type Milestone = {
	name: string
	githubId: number
	kind: "site" | "rules"
	inProgress?: boolean
}

function milestone(name: string, githubId: number, kind: "site" | "rules", inProgress?: boolean): Milestone {
	return { name, githubId, kind, inProgress }
}

type Phase = {
	name: string,
	items: Milestone[],
}

const UserAccounts: Milestone = milestone("User Accounts", 20, "site", true)
const UpdateMovesets: Milestone = milestone("Update Movesets", 35, "rules", true)
const CombatSimplification: Milestone = milestone("Combat Simplification", 34, "rules")

const ImprovePokemonMoves: Milestone = milestone("Improve Pokémon Moves", 22, "rules", true)
const CustomMoves: Milestone = milestone("Custom Moves", 33, "site", true)
const NoDeadLevels: Milestone = milestone("No Dead Levels", 30, "rules")
const WeatherOverhaul: Milestone = milestone("Weather Overhaul", 29, "rules")
const SearchAndFilter: Milestone = milestone("Search and Filter", 24, "site")

const Organization: Milestone = milestone("Organization", 21, "site")
const TrainerPathsClass: Milestone = milestone("Trainer Paths/Class", 37, "rules")
const ItemsParity: Milestone = milestone("Items Parity", 26, "rules")
const DnDParity: Milestone = milestone("DnD Parity", 19, "site")
const StatusEffects: Milestone = milestone("Status Effects", 25, "rules")

const OfficialAPI: Milestone = milestone("Official API", 27, "site", true)
const P5eParityFeatures: Milestone = milestone("P5e Parity Features", 38, "site")
const AbilitiesImprovements: Milestone = milestone("Abilities Improvements", 32, "rules")
const TrainerOrigins55e: Milestone = milestone("Trainer Origins 5.5e", 28, "rules")
const StatBlockBalancing: Milestone = milestone("Stat Block Balancing", 42, "rules")
const FormChanging: Milestone = milestone("Form Changing", 41, "site")
const FeatsOverhaul: Milestone = milestone("Feats Overhaul", 36, "rules")

const MysteryDungeon: Milestone = milestone("Mystery Dungeon", 39, "rules")
const ContestImprovements: Milestone = milestone("Contest Improvements", 40, "rules")
const PrintableRules: Milestone = milestone("Printable Rules", 18, "site")
const EncounterTool: Milestone = milestone("Encounter Tool", 23, "site")
const BetterBondSystem: Milestone = milestone("Better Bond System", 31, "rules")

export const MilestonePhases: Phase[] = [ {
	name: "Nowish",
	items: [
		UserAccounts,
		UpdateMovesets,
		CombatSimplification,
	],
}, {
	name: "Nextish",
	items: [
		ImprovePokemonMoves,
		CustomMoves,
		NoDeadLevels,
		WeatherOverhaul,
		SearchAndFilter,
	],
}, {
	name: "Laterish",
	items: [
		Organization,
		TrainerPathsClass,
		ItemsParity,
		DnDParity,
		StatusEffects,
	],
}, {
	name: "Eventuallyish",
	items: [
		OfficialAPI,
		P5eParityFeatures,
		AbilitiesImprovements,
		TrainerOrigins55e,
		StatBlockBalancing,
		FormChanging,
		FeatsOverhaul,
	],
}, {
	name: "Very Eventuallyish",
	items: [
		MysteryDungeon,
		ContestImprovements,
		PrintableRules,
		EncounterTool,
		BetterBondSystem,
	],
} ]
