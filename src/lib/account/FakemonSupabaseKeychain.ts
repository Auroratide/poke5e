import type { SupabaseClient } from "@supabase/supabase-js"
import * as list from "$lib/utils/list"
import type { OwnedResource, OwnedResourceKeychain } from "./OwnedResourceKeychain"

// Must match get_my_resources and add_my_resources
const PAGE_SIZE = 200
const MAX_ADDS_PER_CALL = 200

const KIND = "fakemon"

export class FakemonSupabaseKeychain implements OwnedResourceKeychain {
	private cache = new Map<string, OwnedResource>()
	private loading: Promise<void> | undefined

	constructor(private readonly client: SupabaseClient) {}

	get(readKey: string): OwnedResource | undefined {
		return this.cache.get(readKey)
	}

	async add(resources: OwnedResource[]): Promise<void> {
		await this.load()

		const notAlreadyAdded = resources.filter((it) => {
			const notCached = !this.cache.has(it.readKey)
			const wouldAddWriteKey = this.cache.get(it.readKey)?.writeKey == null && it.writeKey != null

			return notCached || wouldAddWriteKey
		})

		for (const batch of list.chunk(notAlreadyAdded, MAX_ADDS_PER_CALL)) {
			const { error } = await this.client.rpc("add_my_resources", {
				_resources: batch.map(resourceToRow),
			})

			if (error) {
				throw new KeychainError(`Could not add ${batch.length} fakemon to account.`, error)
			}

			for (const resource of batch) {
				const writeKey = resource.writeKey ?? this.cache.get(resource.readKey)?.writeKey
				this.cache.set(resource.readKey, writeKey == null
					? { readKey: resource.readKey }
					: { readKey: resource.readKey, writeKey },
				)
			}
		}
	}

	async remove(readKey: string): Promise<void> {
		const { error } = await this.client.rpc("remove_my_resource", {
			_kind: KIND,
			_read_key: readKey,
		})

		if (error) {
			throw new KeychainError(`Could not remove fakemon (${readKey}) from account.`, error)
		}

		this.cache.delete(readKey)
	}

	async list(): Promise<OwnedResource[]> {
		await this.load()
		return [...this.cache.values()]
	}

	/** Initial load only */
	load(): Promise<void> {
		return this.loading ?? this.reload()
	}

	/** Force a refresh */
	reload(): Promise<void> {
		this.loading = this.fetchAll().then((resources) => {
			this.cache = new Map(resources.map((it) => [it.readKey, it]))
		}).catch((e) => {
			this.loading = undefined
			throw e
		})

		return this.loading
	}

	private async fetchAll(): Promise<OwnedResource[]> {
		const all: OwnedResource[] = []
		let page: ResourceRow[]

		do {
			const { data, error } = await this.client.rpc("get_my_resources", {
				_kind: KIND,
				_offset: all.length,
			})

			if (error) {
				throw new KeychainError("Could not get fakemon from account.", error)
			}

			page = (data ?? []) as ResourceRow[]
			all.push(...page.map(rowToResource))
		} while (page.length === PAGE_SIZE)

		return all
	}
}

export class KeychainError extends Error {
	constructor(message: string, readonly cause?: unknown) {
		super(message)
	}
}

type ResourceRow = {
	read_key: string,
	write_key: string | null,
}

function rowToResource(row: ResourceRow): OwnedResource {
	return row.write_key == null
		? { readKey: row.read_key }
		: { readKey: row.read_key, writeKey: row.write_key }
}

function resourceToRow(resource: OwnedResource) {
	return {
		kind: KIND,
		read_key: resource.readKey,
		write_key: resource.writeKey ?? null,
	}
}
