import type { Attribute } from "$lib/dnd/attributes"
import { PokemonType } from "$lib/pokemon/types"
import { relativeNumberCompare, type RelativeValue } from "$lib/ui/forms"
import type { MoveListing } from "./MoveListing"
import { MoveRange } from "./range"
import { MoveTime } from "./time"
import { includesSearch } from "$lib/utils/string"

export class MoveFilter {
	private filters: {
		name: string,
		type: string | "",
		power: Attribute | "none" | "",
		tm: number | undefined,
		not: string[],
		time: string | "",
		range: undefined | {
			relative: RelativeValue,
			value: number,
		},
		pp: undefined | {
			relative: RelativeValue,
			value: number,
		},
		cost: undefined | {
			relative: RelativeValue,
			value: number,
		},
		contest: string | "",
		updated: boolean,
	} = {
			name: "",
			type: "",
			power: "",
			not: [],
			tm: undefined,
			time: "",
			range: undefined,
			pp: undefined,
			cost: undefined,
			contest: "",
			updated: false,
		}

	count(): number {
		const isFilterInactive = (filter: unknown) => filter == null || (Array.isArray(filter) ? filter.length === 0 : typeof filter === "string" ? filter === "" : !filter)
		return Object.values(this.filters).reduce<number>((sum, cur) => sum + (isFilterInactive(cur) ? 0 : 1), 0)
	}

	name(value: string): MoveFilter {
		this.filters.name = value
		return this
	}

	type(value: string | ""): MoveFilter {
		this.filters.type = value
		return this
	}

	power(value: Attribute | "none" | ""): MoveFilter {
		this.filters.power = value
		return this
	}

	tm(value: number | undefined): MoveFilter {
		this.filters.tm = value
		return this
	}

	not(ids: string[]): MoveFilter {
		this.filters.not = ids
		return this
	}

	time(value: string): MoveFilter {
		this.filters.time = value
		return this
	}

	rangeInFeet(relative: RelativeValue, value: number | undefined): MoveFilter {
		this.filters.range = value != null ? {
			relative,
			value,
		} : undefined
		return this
	}

	pp(relative: RelativeValue, value: number | undefined): MoveFilter {
		this.filters.pp = value != null ? {
			relative,
			value,
		} : undefined
		return this
	}

	cost(relative: RelativeValue, value: number | undefined): MoveFilter {
		this.filters.cost = value != null ? {
			relative,
			value,
		} : undefined
		return this
	}

	contest(value: string): MoveFilter {
		this.filters.contest = value
		return this
	}

	updated(value: boolean): MoveFilter {
		this.filters.updated = value
		return this
	}

	private matchesRange(move: MoveListing): boolean {
		const range = this.filters.range
		if (range == null) return true

		const matches = (feet: number) => relativeNumberCompare(range.relative, feet, range.value)

		// 0 means melee, so a melee move with reach matches as either melee or its reach
		return matches(MoveRange.asNumberOfFeet(move.range, move.shape))
			|| (move.range.type === "melee" && matches(0))
	}

	apply = (move: MoveListing): boolean => {
		return includesSearch([move.name, ...move.aliases], this.filters.name)
			&& (this.filters.type === "" || move.type === this.filters.type || (!PokemonType.isPokeType(move.type) && this.filters.type === "varies"))
			&& (this.filters.power === "" || move.power.data === this.filters.power || (this.filters.power === "none" && move.power.isNone()) || move.power.appliesToAttribute(this.filters.power as Attribute))
			&& (this.filters.tm == null || move.tm?.id.toString().startsWith(this.filters.tm.toString()))
			&& !this.filters.not.includes(move.id)
			&& (this.filters.time === "" || MoveTime.is(move.time, this.filters.time))
			&& this.matchesRange(move)
			&& (this.filters.pp == null || relativeNumberCompare(this.filters.pp.relative, move.pp, this.filters.pp.value))
			&& (this.filters.contest === "" || this.filters.contest === move.contest?.contest)
			&& (this.filters.cost == null || (move.tm != null && relativeNumberCompare(this.filters.cost.relative, move.tm.cost, this.filters.cost.value)))
			&& (!this.filters.updated || move.updated != null)
	}
}
