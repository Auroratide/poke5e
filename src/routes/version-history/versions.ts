import { Url } from "$lib/site/url"

export type VersionHistory = {
	versions: {
		name: `v${number}.${number}.${number}`,
		description: string[],
	}[],
	groups: {
		name: `v${number}.${number}`,
		highlight: string,
		description: string,
	}[]
}

export const versionHistory: VersionHistory = {
	versions: [ {
		name: "v1.12.20",
		description: [
			"<strong>Beta</strong>: New way to manage a trainer or pokemon's inventory directly from their sheet, without having to go through the Edit menu.",
			"<strong>Pokemon</strong>: Raticate now has a swim speed.",
			"<strong>Bugfix</strong>: Fix issue where adding the 'official' fakemon required a page refresh to actually see them.",
			"<strong>Bugfix</strong>: Using '0' for the move range filter now shows melee moves with reach.",
			"<strong>Bugfix</strong>: Fire Lash is a melee reach move.",
		],
	}, {
		name: "v1.12.19",
		description: [
			"<strong>Performance</strong>: Improve load speed and stability of the trainer pages.",
			"<strong>Bugfix</strong>: Fix for 'untraceable' text sometimes ending up in the description text of abilities of fakemon.",
			"<strong>Bugfix</strong>: Fix HP allocation during evolution at level up, where CON increases would add to HP twice.",
			"<strong>Moves</strong>: Clarify the attack-miss condition on Stomping Tantrum and Temper Flare.",
			`<strong>Beta, Moves</strong>:<ul>
				<li><strong>Aqua Cutter</strong>: Made into a reach melee move.</li>
				<li><strong>Explosion</strong>: Overhauled into a bigger version of Self-Destruct.</li>
				<li><strong>Headbutt</strong>: Can now flinch.</li>
				<li><strong>Heart Stamp</strong>: Can now flinch.</li>
				<li><strong>Leaf Blade</strong>: Add Str to move powers.</li>
				<li><strong>Psycho Cut</strong>: Made into a reach melee move.</li>
				<li><strong>Superpower</strong>: Reduce Str/Dex drawback from -10 to -4.</li>
				<li><strong>Transform</strong>: Overhauled to last longer, work on objects, and no longer need concentration.</li>
				<li><strong>Upper Hand</strong>: Now flinches.</li>
			</ul>`,
		],
	}, {
		name: "v1.12.18",
		description: [
			"<strong>Abilities</strong>: Trace updated to allow it to attempt to copy an ability until it succeeds. Additionally, more abilities have been marked as being untraceable.",
			"<strong>Encounter Tool</strong>: The Encounter Tool will no longer generate encounters with legendary pokémon.",
			"<strong>Trainers</strong>: When leveling up a Pokémon that can evolve, the level up helper will now prompt you to evolve the pokémon first.",
			"<strong>Bugfix</strong>: Reapply changes made to Orbeetle from v1.12.11, which accidentally got lost in a different update.",
		],
	}, {
		name: "v1.12.17",
		description: [
			`<strong>Beta, Moves</strong>:<ul>
				<li><strong>Assurance</strong>: Changed double damage to double damage dice.</li>
				<li><strong>Avalanche</strong>: Changed double damage to double damage dice.</li>
				<li><strong>Brine</strong>: Changed double damage to double damage dice.</li>
				<li><strong>Bubble</strong>: Updated into a cone attack.</li>
				<li><strong>Dragon Dance</strong>: Buffed to include more effects when used.</li>
				<li><strong>Flail</strong>: Changed double damage to double damage dice.</li>
				<li><strong>Light Screen, Reflect</strong>: Overhauled to be more support-like and persistent.</li>
				<li><strong>Reversal</strong>: Changed double damage to double damage dice.</li>
			</ul>`,
			"<strong>Pokémon</strong>: Remove flying speed off Druddigon.",
			"<strong>Pokémon</strong>: Grant Finizen and Palafin the same blindsight that 5e Dolphins have.",
			"<strong>Pokémon</strong>: Allow Zygarde 100% to have Aura Break as an ability.",
			"<strong>Pokémon</strong>: Form changes now specify the way in which pokémon stats change.",
			"<strong>Combo Master, Skill Link</strong>: Changed to work differently than each other, and to be therefore stackable.",
			"<strong>Items</strong>: Added Loaded Dice.",
			"<strong>Items</strong>: Added TMs as items that can be added to a trainer's inventory.",
			"<strong>Abilities</strong>: Supersweet Syrup now only applies attack bonus to allies.",
			"<strong>Encounter Tool</strong>: Specify Level vs Pokemon in the form.",
			"<strong>Bugfix</strong>: Leading and trailing spaces now allowed when filtering encounters for region names.",
			"<strong>Bugfix</strong>: Form change details added back, were erroneously removed in a previous update.",
		],
	}, {
		name: "v1.12.16",
		description: [
			`<strong>Beta, Moves</strong>: Many rock-type moves updated for 2024 edition:<ul>
				<li><strong>Ancient Power</strong>: STR removed from move powers; WIS and CHA added.</li>
				<li><strong>Diamond Storm</strong>: Shape changed, and more consistent AC bonus.</li>
				<li><strong>Head Smash</strong>: CON added to move powers.</li>
				<li><strong>Meteor Beam</strong>: Damage is reduced to match Solar Beam.</li>
				<li><strong>Mighty Cleave</strong>: WIS added to move powers.</li>
				<li><strong>Power Gem</strong>: WIS added to move powers.</li>
				<li><strong>Rock Blast</strong>: DEX added to move powers.</li>
				<li><strong>Rock Slide</strong>: Changed to an AoE line move.</li>
				<li><strong>Rock Wrecker</strong>: DEX added to move powers.</li>
				<li><strong>Rollout</strong>: DEX added to move powers.</li>
				<li><strong>Salt Cure</strong>: CON and CHA added to move powers.</li>
				<li><strong>Smack Down</strong>: Range increased, and DEX added to move powers.</li>
				<li><strong>Stone Axe</strong>: DEX added to move powers.</li>
				<li><strong>Stone Edge</strong>: Overhauled into a persistent wall.</li>
			</ul>`,
			"<strong>Beta, Move Customization</strong>: Added the ability to customize pokemon moves (type, move powers, time, duration, and range).",
			`<strong>Beta, Pokemon</strong>: Standardize the HP of level 1 pokemon in Gens 1-7 to a consistent formula:<ul>
				<li><strong>Farfetch'd</strong>: 25 → 19
				<li><strong>Omanyte</strong>: 28 → 20
				<li><strong>Kabuto</strong>: 28 → 20
				<li><strong>Dratini</strong>: 20 → 18
				<li><strong>Aipom</strong>: 25 → 20
				<li><strong>Murkrow</strong>: 20 → 21
				<li><strong>Unown</strong>: 20 → 21
				<li><strong>Pineco</strong>: 25 → 21
				<li><strong>Dunsparce</strong>: 20 → 22
				<li><strong>Gligar</strong>: 18 → 19
				<li><strong>Smoochum</strong>: 24 → 18
				<li><strong>Elekid</strong>: 26 → 19
				<li><strong>Magby</strong>: 26 → 19
				<li><strong>Azurill</strong>: 14 → 13
				<li><strong>Feebas</strong>: 16 → 15
				<li><strong>Darumaka</strong>: 24 → 20
				<li><strong>Trubbish</strong>: 19 → 17
			</ul>`,
			"<strong>Moves</strong>: Reword Thousand Arrows to be more clear on its use of 5e terminology.",
			"<strong>Moves</strong>: Reword the multistrike feature of moves such as Pin Missile to differentiate 'hit' versus 'strike'.",
			"<strong>Bugfix</strong>: If a pokemon has a 2024 edition feat, but the app is in 2018 edition mode, then the 2024 definition of the feat will now show instead of no description.",
		],
	}, {
		name: "v1.12.15",
		description: [
			"<strong>Bugfix</strong>: Fix issue where removing moves from pokemon would crash the app.",
		],
	}, {
		name: "v1.12.14",
		description: [
			"<strong>Rules/Reference</strong>: Renamed \"Reference\" to \"Rules\" for clarity.",
			"<strong>Rules</strong>: Added rules for <a href=\"/rules/combat#fleeing\">Fleeing</a> to the Combat page.",
			`<strong>Rules</strong>: Added a supplement detailing <a href="${Url.rules.biomes()}">Biomes and Habitats</a>.`,
			"<strong>Items</strong>: Timer Ball now works differently, no longer requiring concentration and putting it on par with the other pokeballs.",
			"<strong>Bugfix</strong>: Fix issue where selecting new moves on pokemon was not updating the PP.",
			`<strong>Beta</strong>: <a href="${Url.betaTesting()}">Beta testing</a> new definitions for moves Bulk Up, Roost, Helping Hand, Double Team, Snore, and Teleport. Also new definitions for abilities Prankster and Guts.`,
		],
	}, {
		name: "v1.12.13",
		description: [
			"<strong>Reference</strong>: Added the Chainmail and Charizards supplement, a set of modifications to the rules for blending pokémon with the D&D world and classes.",
			"<strong>Moves</strong>: Sleep Talk and Snore more precisely define how they interact with the Asleep status effect.",
			"<strong>Moves</strong>: Clarify that Baton Pass does not only apply to negative status effects.",
			"<strong>Pokemon</strong>: Can now filter for pokemon found in a region, not just native to a region.",
			"<strong>Bufgix</strong>: Fix issue where moves were showing 'at higher levels' when the damage in fact did not scale with level.",
			"<strong>Bufgix</strong>: Selecting a tag while editing a trainer, pokemon, or fakemon no longer also completes the edit form.",
			"<strong>Bufgix</strong>: Reordering a filtered list of trainers, pokemon, and fakemon now works as intended.",
		],
	}, {
		name: "v1.12.12",
		description: [
			"Some fields, such as trainer description, now offer formatting options so text can contain bold or italicized text, or lists.",
			"<strong>Tag Filters</strong>: Now persist from page to page so they do not need to be reapplied all the time.",
			`<strong>Moves</strong>: The following generation 8 and 9 moves have been updated for consistency with mainline games and with the damage patterns of moves from generations 1 to 7:<ul>
				<li><strong>Apple Acid</strong>: Damage increased.</li>
				<li><strong>Astral Barrage</strong>: Damage increased.</li>
				<li><strong>Aura Wheel</strong>: Damage increased.</li>
				<li><strong>Axe Kick</strong>: Damage increased.</li>
				<li><strong>Barb Barrage</strong>: Damage increased.</li>
				<li><strong>Bitter Blade</strong>: Damage increased.</li>
				<li><strong>Bitter Malice</strong>: Damage increased.</li>
				<li><strong>Blood Moon</strong>: Damage decreased.</li>
				<li><strong>Chilling Water</strong>: Damage decreased.</li>
				<li><strong>Electro Shot</strong>: Damage decreased.</li>
				<li><strong>Expanding Force</strong>: Damage increased.</li>
				<li><strong>Flip Turn</strong>: Damage decreased.</li>
				<li><strong>Glacial Lance</strong>: Damage increased.</li>
				<li><strong>Hyper Drill</strong>: Damage increased.</li>
				<li><strong>Infernal Parade</strong>: Damage increased.</li>
				<li><strong>Meteor Beam</strong>: Given a secondary effect making saves against it harder.</li>
				<li><strong>Mortal Spin</strong>: Damage increased.</li>
				<li><strong>Overdrive</strong>: Damage decreased.</li>
				<li><strong>Pyro Ball</strong>: Damage increased.</li>
				<li><strong>Raging Bull</strong>: Damage increased.</li>
				<li><strong>Salt Cure</strong>: Damage increased.</li>
				<li><strong>Scale Shot</strong>: Damage increased.</li>
				<li><strong>Scorching Sands</strong>: Damage increased.</li>
				<li><strong>Spirit Break</strong>: Damage decreased.</li>
				<li><strong>Steel Beam</strong>: Damage decreased.</li>
				<li><strong>Strange Steam</strong>: Damage increased.</li>
				<li><strong>Supercell Slam</strong>: Damage increased.</li>
				<li><strong>Surging Strikes</strong>: Damage decreased.</li>
				<li><strong>Tachyon Cutter</strong>: Damage increased.</li>
				<li><strong>Temper Flare</strong>: Damage increased.</li>
				<li><strong>Terrain Pulse</strong>: Damage increased.</li>
				<li><strong>Thunder Cage</strong>: Damage increased.</li>
				<li><strong>Torch Song</strong>: Damage increased.</li>
				<li><strong>Triple Dive</strong>: Damage decreased.</li>
				<li><strong>Wave Crash</strong>: Damage changed (increased or decreased depending on level).</li>
			</ul>`,
			"<strong>Abilities</strong>: Added the following abilities: Aerilate, Parental Bond, Delta Stream, Mega Sol, Dragonize, Piercing Drill, Spicy Spray, Eelevate, Fire Mane, Aura Guard.",
		],
	}, {
		name: "v1.12.11",
		description: [
			"When the site is set to the 2018 edition, this is now indicated in the site title.",
			"<strong>Pokémon</strong>: Tweaks to the Orbeetle line: Dottler INT and WIS changed to 12 each; Orbeetle SR (9 → 6); Orbeetle CON (12 → 13) and INT (14 → 16); Orbeetle given a hover speed in place of its original climbing speed.",
			"<strong>Moves</strong>: Assurance's bonus damage condition clarified to activate more reliably.",
			"<strong>Encounters</strong>: Encounter tool now randomizes gender and nature. It applies the nature bonus.",
			"<strong>Feats</strong>: Clarify that Melee Master activates once per move.",
		],
	}, {
		name: "v1.12.10",
		description: [
			"<strong>TMs</strong>: Raise Ice Punch's monetary cost to match Thunder Punch and Fire Punch.",
			"<strong>Reference</strong>: Started a Frequently Asked Questions page.",
			"<strong>Reference</strong>: Clarify when MOVE and STAB applies to move damage in the Combat rules.",
			"<strong>Bugfix</strong>: Fill in the remaining entries for experience in the 2018 edition of the ruleset. This fixed a bug in the Encounter Tool where numerous Snorlaxes could be generated without bound.",
		],
	}, {
		name: "v1.12.9",
		description: [
			"<strong>Bugfix</strong>: Menu can now be scrolled on smaller mobile screens.",
			"<strong>Bugfix</strong>: Encounter tool now properly restricts pokemon levels between 1 and 20.",
			"<strong>Bugfix</strong>: Allow the removal of fakemon evolution lines of fakemon that have been previously removed.",
			"<strong>Tags</strong>: When filtering by tags, can now specify whether 'Any' tag should be matched or 'All' tags should be matched.",
			"<strong>Moves</strong>: Clarify that Volt Tackle is a melee move.",
		],
	}, {
		name: "v1.12.8",
		description: [
			"Widened the layout of the website so larger screens can take advantage of the space.",
			`<strong>Resources</strong>: Added a new <a href="${Url.resources()}">Resources</a> section to the menu, which hosts externally created tools and documents.`,
			"<strong>Pokémon</strong>: Adjust the ASI gained from evolving Mime Jr. to Galarian Mr. Mime (8 → 7), and Applin to Dipplin (14 → 13), in order to account for ASI not gained from leveling up due to number of evolution stages in their respective lines.",
			"<strong>Language</strong>: Language preference is now saved, so subsequent site visits default to language of choice.",
			"<strong>Language</strong>: Pokemon types are now translated.",
			"<strong>Language</strong>: The beginning of a German translation added, mostly for terms.",
			"<strong>Bugfix</strong>: Increasing CON on evolution now appropriately increases HP.",
		],
	}, {
		name: "v1.12.7",
		description: [
			"<strong>Bugfix</strong>: Fix issue where leveling up a pokemon was sometimes duplicating its ASI to pokemon of the same species.",
			"<strong>Accessibility</strong>: Improve keyboard-only and screenreader experience for reordering trainers and pokemon.",
		],
	}, {
		name: "v1.12.6",
		description: [
			"<strong>Trainers</strong>: The trainer list can now be sorted, and it shows a few more details of the trainer.",
			"<strong>Trainers</strong>: Trainer hit dice size can now be customized as an Advanced Option when editing.",
			"<strong>Abilities</strong>: Clarify Stakeout's duration.",
			"<strong>References</strong>: Reference headers now link, allowing direct links to them.",
			"<strong>Bugfix</strong>: Pokemon level ups now use custom hit dice properly, if provided.",
		],
	}, {
		name: "v1.12.5",
		description: [
			"<strong>Pokémon</strong>: Fix Carvanha's moveset. It learns Poison Fang instead of Poison Sting.",
			"<strong>Pokémon</strong>: Add some base speed to Gossifleur and Eldegoss.",
			"<strong>Moves</strong>: And INT an CHA to the list of attributes that Mystical Power buffs.",
			"<strong>Moves</strong>: Specify that Dig requires an action to reappear, like Fly.",
			"<strong>Moves</strong>: Ivy Cudgel now expands critical hit range.",
			"<strong>Moves</strong>: Revelation Dance now properly confers STAB in its calculations.",
			"<strong>Moves</strong>: Clarify that the stacks of Bulk Up apply only to one of to-hit or AC.",
			"<strong>Moves</strong>: Clarify Payback's bonus damage and activation condition.",
			"<strong>Moves</strong>: Clarify the ending condition of Work Up.",
			"<strong>Moves</strong>: Expand Throat Chop's scope to include all moves (not just attacks), and to optionally affect spells with verbal components.",
			"<strong>Moves</strong>: Updated the status condition table for Tri Attack so as not to require rerolls on a 4.",
			"<strong>Moves</strong>: Venom Drench now confers Badly Poisoned when the target is already poisoned.",
			"<strong>Moves</strong>: Clarify that Flail does x3 damage, not x6, when at low health.",
			"<strong>Moves</strong>: Added 'None' to the Move Power filter, so it is possible to find moves that specify no move power.",
			"<strong>Reference</strong>: The Skilled Feat now allows 3 skills on pokémon instead of one, since Skill Expert already added one skill proficiency.",
			"<strong>Reference</strong>: Added Legendary Feats to the list of Legendary/Boss Abilities.",
			"<strong>Bugfix</strong>: Remove move powers from moves that do not use it (Dragon Cheer, Noble Roar, No Retreat).",
			"<strong>Bugfix</strong>: Add to-hit and damage indicators to Cut.",
		],
	}, {
		name: "v1.12.4",
		description: [
			"<strong>Bugfix</strong>: Fix Encounter Tool not generating pokemon when no region specified.",
			"<strong>Bugfix</strong>: Fix some unreadable text in Dark Mode.",
			"<strong>Moves</strong>: Add CHA to Aqua Step and Flower Trick as a move power, and CON to Torch Song as a move power.",
		],
	}, {
		name: "v1.12.3",
		description: [
			"<strong>Pokémon</strong>: Added region information to pokémon, and made native region a filter.",
			"<strong>Fakémon</strong>: Region information can be added to Fakémon.",
			"<strong>Encounter Tool</strong>: Region can now be used as a filter for generating encounters.",
			"<strong>Pokémon</strong>: Update the SRs of Dreepy (½ → 1) and Drakloak (3 → 7) to match other pseudo-legendary SRs.",
			"<strong>Pokémon</strong>: Changed size of Hisuian Arcanine to large, from medium.",
			"<strong>Pokémon</strong>: Replaced Koraidon's and Miraidon's \"gliding\" speeds with flying and hover respectively.",
			"<strong>Moves</strong>: Clarify wording on Camouflage that it replaces the pokemon's type, and depends on environment rather than terrain.",
			"<strong>Abilities</strong>: Ice Body confers immunity to hail damage.",
			"<strong>Reference</strong>: Added a clause in damage types that universalizes the effects of changing a pokémon's type.",
			"<strong>Reference</strong>: Added the Oak's Parcel One-Shot Adventure to the Supplements.",
		],
	}, {
		name: "v1.12.2",
		description: [
			"<strong>Bugfix</strong>: Fix for abilities sometimes getting duplicated in the Fakémon editor.",
			"<strong>Moves</strong>: Allow Mystical Power to use Int, Wis, and Cha so each Lake Guardian benefits equally.",
		],
	}, {
		name: "v1.12.1",
		description: [
			"<strong>Encounters</strong>: For pokémon with multiple possible abilities, randomize the ability.",
			"<strong>Encounters</strong>: Allow fakémon to be selected and generated in the encounter generator.",
			"<strong>Bugfix</strong>: Align Giga Drain's starting damage to other moves of its tier (2d6 → 1d12).",
			"<strong>Bugfix</strong>: Fix issue where hit dice was wrong for pokémon generated by the Encounter Tool.",
			"<strong>Bugfix</strong>: Fix issue where PP was sometimes always 5 for pokémon generated by the Encounter Tool.",
			"<strong>Bugfix</strong>: Stop showing deprecated eeveelutions on all lists in the site.",
		],
	}, {
		name: "v1.12.0",
		description: [
			"<strong>New!</strong>: Level Up trainers and pokémon! As of this version, it lets you roll for HP increase, select Ability Score Increases, choose Feats, choose trainer features, and review new moves.",
			"<strong>New!</strong>: Pokémon can be copied from one trainer to another using the Transfer button. This lets trainers trade pokémon, or DMs give control of pokémon to trainers that caught them.",
			"<strong>New!</strong>: Trainers, Pokémon, and Fakémon can now be Tagged using any number of descriptors. You can use tags as a filter, allowing you to organize things into categories you find useful.",
			"<strong>Reference</strong>: The Reference pages have been reorganized into three categories: Core Rules, Appendix, and Supplements. The goal of the reorganization is to make it easier to learn the system, putting all the core rules up front in a logically readable order rather than mixing everything alphabetically.",
			"<strong>Fakémon</strong>: Biomes can be added to fakémon.",
			"<strong>Moves</strong>: Fix starting damage of Psystrike (2d6 → 4d4).",
			"<strong>Pokémon</strong>: Fix biomes of Galarian Darumaka and Darmanitan to be snowy.",
			"<strong>Items</strong>: Lowered the prices of Lure, Heavy, and Love balls to balance the value of their effects against the Ultra Ball standard.",
		],
	}, {
		name: "v1.11.14",
		description: [
			"<strong>Pokémon</strong>: Gave Palafin line a walking speed to match other water-based pokémon.",
			"<strong>Abilities</strong>: Clarify that King's Shield activates Stance Change even if it fails.",
			"<strong>Moves</strong>: Slightly increase damage of Gigaton Hammer so it is stronger than Hyper Beam, since Gigaton Hammer is not AoE.",
			"<strong>Trainers</strong>: Show SR of trainer's pokémon on their pages.",
			"<strong>Feats</strong>: Clarify that Hidden Ability adds to the pokémon's existing ability.",
			"<strong>Bugfix</strong>: Fix Quaxly's evolution ASI (10 → 6).",
			"<strong>Bugfix</strong>: Fix Infernape's SR (12 → 13).",
		],
	}, {
		name: "v1.11.13",
		description: [
			"<strong>Pokémon</strong>: Standardize the starting HP of all gen 8 and 9 pokémon to the same formula used for gens 1-7. Some pokémon's starting HP have increased, and some have decreased as a result.",
			"<strong>Moves</strong>: Fix the damage curve of Barb Barrage (7d4 to 5d4 at final tier).",
			"<strong>Bugfix</strong>: Add healing modifer to Wish.",
		],
	}, {
		name: "v1.11.12",
		description: [
			"<strong>Pokémon</strong>: Reduce the SR of Hisuian Voltorb and Hisuian Growlithe from 1 to ½ in order to match their non-Hisuian counterparts.",
			"<strong>Pokémon</strong>: Wonder Guard now also specifies that it protects against any move (including saves), not just attack rolls.",
			"<strong>Moves</strong>: Transform now also affects AC explicitly.",
			"<strong>Moves</strong>: Leech Seed now ends when combat ends.",
			"<strong>Moves</strong>: Disambiguate the charging rule on Megahorn and Horn Attack.",
			"<strong>Moves</strong>: Sludge only requires its save against poison when the attack hits.",
			"<strong>Items</strong>: Clarify wording on status-healing berries that they can be used when the status effect is obtained.",
			"<strong>Items</strong>: Choice Scarf now specifies a duration on its effect.",
			"<strong>Bugfix</strong>: Fixed bug where when Adaptability was added to Fakémon, it did not always show the name or description.",
		],
	}, {
		name: "v1.11.11",
		description: [
			"Made a backend change which should decrease occurrence of the trainers and fakemon pages being unavailable.",
			"Show max SR and pokéslots on trainer sheet.",
			"<strong>Items</strong>: Added Choice Scarf, Choice Band, and Choice Specs.",
			"<strong>Abilities</strong>: Place a stacking limit on the AC bonus of Well-Baked Body so it cannot stack infinitely.",
			"<strong>Abilities</strong>: Sand Force now grants Sandstorm immunity.",
			"<strong>Pokémon</strong>: Reallocate Clodsire's attributes to accurately reflect Wooper's evolution ASI bonus.",
		],
	}, {
		name: "v1.11.10",
		description: [
			"Beta testing options now available on Settings Page.",
			"<strong>Reference</strong>: Amended STAB rules to remove 'STAB is 0' terminology, which now enables rules which were using STAB as a modifer.",
			"<strong>Abilities</strong>: Add a limit to the uses of Seed Sower, to remove the potential for infinite healing.",
			"<strong>Abilities</strong>: Wind Power is now properly affected by Tailwind and Aeroblast.",
		],
	}, {
		name: "v1.11.9",
		description: [
			"<strong>New!</strong> Dark mode can now be set in the Settings Menu!",
			"<strong>Moves:</strong> Overhaul the move Tidy Up to account for the moves it targeted being reactions and not field effects.",
			"<strong>Moves:</strong> Clarify that Reversal only does times three damage at 10% HP.",
			"<strong>Items:</strong> Clarify that Eject Button's switch only applies to the holder of the item.",
			"<strong>Items:</strong> For Metal Coat, King's Rock, Deep Sea Scale, and Deep Sea Tooth, clarify what pokémon can evolve from them.",
			"<strong>UI:</strong> Slight improvement to action buttons.",
			"<strong>Bugfix:</strong> Added healing amount to Soft Boiled move.",
			"<strong>Bugfix:</strong> Correct Life Dew's healing amount at levels 5-10.",
			"<strong>Bugfix:</strong> Various grammatical errors in moves and items.",
			"<strong>Bugfix:</strong> Stop trainer page from sometimes rendering the trainer list and pokemon list simultaneously.",
		],
	}, {
		name: "v1.11.8",
		description: [
			"Can now click to zoom in on pokemon and trainer images.",
			"<strong>Pokémon</strong>: Added sprites for female Frillish, Jellicent, and Pyroar.",
			"<strong>Moves</strong>: Specify that Lunge's range has reach.",
			"<strong>Reference</strong>: Clarify Trainer Path Guru's Mind feature when rolling on the confusion table.",
			"<strong>Bugfix</strong>: Fix Litleo and Pyroar gender ration from 1:1 to 7:1.",
		],
	}, {
		name: "v1.11.7",
		description: [
			"Portuguese translations added!",
			"<strong>Pokémon</strong>: Added Basculin (Blue) and Basculin (White).",
			"<strong>Pokémon</strong>: Tweaked Basculegion ♂ and Basculegion ♀ stats so the totals are equal.",
			"<strong>Moves</strong>: Clarify the DC of Decorate.",
			"<strong>Bugfix</strong>: Frosmoth at min level 5 should have level 6 moves.",
			"<strong>Bugfix</strong>: No longer resets the scroll position of the pokémon list when navigating a trainer's pokémon.",
		],
	}, {
		name: "v1.11.6",
		description: [
			"<strong>Bugfix</strong>: Fix issue where Edit button was unreachable on mobile.",
		],
	}, {
		name: "v1.11.5",
		description: [
			"<strong>Bugfix</strong>: Healing moves do not have STAB.",
			"Enhanced error reporting so it is easier to debug issues.",
		],
	}, {
		name: "v1.11.4",
		description: [
			"<strong>Moves</strong>: Clarify the range of moves with circular radius (only specify radius, not diameter <em>and</em> radius).",
			"<strong>Moves</strong>: Add an optional rule to Metronome to allow for rolling the rest of the 256 TMs.",
			"<strong>Reference</strong>: Clarify the wording of the Poison Heal ability.",
			"<strong>Bugfix</strong>: Show damage calculations for moves with no specific move power.",
			"<strong>Bugfix</strong>: Fakémon created from a template now show the correct ID.",
		],
	}, {
		name: "v1.11.3",
		description: [
			"<strong>Moves</strong>: Tera Blast now accepts any move power. Changed since every pokémon can learn it, and like Hidden Power they should be able to all use it equally well.",
			"<strong>Moves</strong>: Buff Shell Trap damage from 1d10 to 3d8, to match its later level damage curve better.",
			"<strong>Moves</strong>: Buff Zing Zap damage from 1d10 to 2d6, to match its later level damage curve better.",
			"<strong>Moves</strong>: Added that Weather Ball is a ranged attack roll. Additionally, Weather Ball now deals extra damage when used inside of weather.",
			"<strong>Items</strong>: Added Egg Incubators to items list.",
			"<strong>Bugfix</strong>: Less erratic scrolling on the Fakemon page.",
			"<strong>Bugfix</strong>: Pokemon evolutions show even when the backend system is down.",
			"<strong>Bugfix</strong>: TM reference page now shows all TMs.",
		],
	}, {
		name: "v1.11.2",
		description: [
			`<strong>Reference</strong>: Added the original handbook's rules around flying/burrowing speed, reach, and raised/grounded. This can be seen on the <a href="${Url.rules.combat()}">Combat page</a>.`,
			"<strong>Fakémon</strong>: Can now create Fakémon off of a template pokémon, so making variants is much easier.",
			"<strong>Abilities</strong>: Restrict Opportunist to enemies, to better align with the games.",
			"<strong>Moves</strong>: On move pages, list the pokémon that learn the move by level, TM, and breeding.",
			"<strong>Moves</strong>: Allow filtering by the 'varies' move type on the moves list.",
			"<strong>Trainers</strong>: Can see \"DM Info\" on trainer pokémon, which shows the pokémon's catch rate and exp award.",
			"<strong>Bugfix</strong>: Many pokémon erroneously had the \"Ice\" biome. This has been changed to \"Glacier\".",
			"<strong>Bugfix</strong>: Upgrade Corviknight's hit dice to d12 from d8.",
			"<strong>Bugfix</strong>: Give Orbeetle the correct starting HP for its level.",
		],
	}, {
		name: "v1.11.1",
		description: [
			"<strong>Pokémon</strong>: Added Eternal Flower Floette.",
			"<strong>Pokémon</strong>: Lugia given a swim speed.",
			"<strong>Pokémon</strong>: Kartana's size changed to Tiny.",
			"<strong>Bugfix</strong>: Stellar Type tera tag was broken in some places.",
			"<strong>Bugfix</strong>: Remove duplicate moves on Alolan Muk and Zekrom.",
			"<strong>Bugfix</strong>: Fix how the version history page (this page) lists subversions.",
		],
	}, {
		name: "v1.11.0",
		description: [
			"<strong>Custom Abilities!</strong> Custom Abilities may now be added to Fakémon and Trainer Pokémon.",
			"<strong>Multiple Abilities!</strong> Trainer Pokémon now specify more than one ability. Useful for the Guru Trainer Path or taking the Hidden Ability feat.",
			"<strong>STAB Update</strong>: After lots of feedback, STAB has been changed from using 'Move Power' to using 'Proficiency Bonus'.",
			"<strong>STAB Customization</strong>: STAB can be customized in two ways. You can change its base ruleset (for example, if you want to continue using Move Power as STAB). And, you can apply an arbitrary bonus to STAB if it is boosted by something, for example by a custom Trainer Path.",
			"<strong>Moves</strong>: Gunk Shot base damage updated.",
			"<strong>Moves</strong>: Grassy Terrain now correctly specifies groundedness condition.",
			"<strong>Pokémon</strong>: Wattrel and Kilowattrel given walking speeds, like the other birds.",
		],
	}, {
		name: "v1.10.9",
		description: [
			"<strong>Pokémon</strong>: Update Gallade's minimum level to match Gardevoir.",
			"<strong>Pokémon</strong>: Reduce Frosmoth's minimum level to be closer to Snom's evolution requirement.",
			"<strong>Pokémon</strong>: Fix the egg moves lists of various Pokémon.",
			"<strong>Moves</strong>: Rework Revelation Dance so it can be used by any Pokémon, and so it correctly confers STAB.",
			"<strong>Moves</strong>: Reword Brutal Swing to clarify its range of effect.",
			"<strong>Items</strong>: Added Razor Fang.",
			"<strong>Reference</strong>: Change Throw Pokéball range from 30ft/60ft to a flat 60ft, to match the original PHB.",
			"<strong>Reference</strong>: Clarify that Commander's Follow Me feature applies to hatched pokémon as well.",
			"<strong>Bugfix</strong>: Add to-hit to Rock Smash.",
		],
	}, {
		name: "v1.10.8",
		description: [
			"<strong>Bugfix</strong>: Re-add cost to TMs pages.",
			"<strong>Bugfix</strong>: Add to-hit to Wood Hammer.",
		],
	}, {
		name: "v1.10.7",
		description: [
			"<strong>New</strong>: Can now reorder pokemon in trainer roster!",
			"<strong>Reference</strong>: On Wrangler Feat, replace DEX move power requirement with STR, so it synergizes with grapple.",
			"<strong>Items</strong>: Add restriction to PP Up, that it can't be used to increase a move's PP to more than twice the original PP.",
		],
	}, {
		name: "v1.10.6",
		description: [
			"<strong>Pokémon</strong>: Correct Alolan Vulpix's biomes.",
			"<strong>Pokémon</strong>: Allow Cubone to learn Tackle as a starting move.",
			"<strong>Moves</strong>: Clarify Recover can target self.",
			"<strong>Items</strong>: Added Mirror Herb.",
		],
	}, {
		name: "v1.10.5",
		description: [
			"<strong>Pokémon</strong>: Added Therian Forms and Primal Forms.",
			"<strong>Items</strong>: Added Blue Orb and Red Orb.",
			"<strong>Reference</strong>: Buff AC Up Feat to +2 AC.",
			"French translations for Pokémon abilities added.",
			"Image assets are now self-served rather than borrowed from a third-party repository.",
		],
	}, {
		name: "v1.10.4",
		description: [
			"<strong>Pokémon</strong>: Egg moves added for the following Pokémon: Tauros, Rufflet, Grookey, Scorbunny, Sobble, Skwovet, Rookidee, Applin, Eiscue, Indeedee, Morpeko, Bloodmoon Ursaluna.",
			"<strong>Pokémon</strong>: Adjusted evolution requirement for Gimmighoul to be only optionally grindy.",
			"<strong>Items</strong>: Added Gimmighoul Coin as an item.",
		],
	}, {
		name: "v1.10.3",
		description: [
			"<strong>Pokémon</strong>: Biomes now shown on pokémon stat blocks.",
			"<strong>Items</strong>: Black Sludge now recovers its charges.",
			"<strong>Reference</strong>: Peak Power may be used to take a Feat.",
			"<strong>Bugfix</strong>: Misdreavus does not need Spite as an egg move since it has it as a starting move.",
			"Errors now emit an ID which when reported can be used to help support identify issues.",
		],
	}, {
		name: "v1.10.2",
		description: [
			"<strong>Bugfix</strong>: Encounter tool now generates upleveled pokémon with HP values for that level.",
			"<strong>Bugfix</strong>: Encounter tool XP estimation now accounts for rules version (2018 vs 2024).",
			"<strong>Encounters</strong>: Encounter tool will now select up to 4 random moves from pokemon being generated.",
			"<strong>Pokémon</strong>: Weezing abilities Neutralizing Gas, Stench, and Misty Surge added.",
			"<strong>Pokémon</strong>: Lowered Snorlax Min Level to 8 to match Munchlax's evolution requirement.",
			"<strong>Items</strong>: Leftovers now recovers its charges.",
			"Can now select > or < in various filters.",
		],
	}, {
		name: "v1.10.1",
		description: [
			"<strong>Bugfix</strong>: Fix STAB calculation on moves whose native modifier was 0.",
			"<strong>Bugfix</strong>: Fix some moves which incorrectly showed a to-hit modifier, or did not show damage calculation.",
			"<strong>Items</strong>: Correct some items to match the original Player Handbook.",
		],
	}, {
		name: "v1.10.0",
		description: [
			`<strong>New!</strong> The <a href="${Url.encounterTool()}">Encounter Tool</a> lets you generate and set up random encounters for your players. Feedback is appreciated for its balance.`,
			`<strong>New!</strong> Spanish translations provided for many things on the site, including Abilities, Moves, and Items. You can change your preferred language in <a href="${Url.settings()}">Settings</a> or in the footer.`,
			"TMs: 155 new TMs added according to the list, and most Pokémons' TM lists have been updated according. Note: Some Pokémon still need new TMs added to them.",
			"Dipplin can finally learn Dragon Cheer as a TM.",
			"Trainers: 'Transfer' option added, allowing the transfer of edit access of a trainer to another player or different device.",
			"Reference: Contest rules are added to the Reference. Note: Some moves do not (yet) have contest definitions defined.",
			"Pokémon, Moves, TMs, Items, and Fakémon now have advanced filtering options, allowing you to filter by SR, biome, type, and more.",
			"Items: Adjust Quick Ball DC modifier to -15, buffed from -8.",
		],
	}, {
		name: "v1.9.8",
		description: [
			`New! On the <a href="${Url.backups.home()}">Backups Page</a>, You can back up your trainers and fakémon to a file, and restore your trainers and fakémon from backup files, in case they get lost.`,
			"Trainer Pokémon moves now show which dice to use based on the pokémon's level. Additionally, STAB now accounts for 2018 vs 2024 rulesets.",
			"Trainer Pokémon moves now only show the rolls necessary to execute the move (i.e. hide Save DC if the move does not call for a saving throw).",
			"Moves with Contest Rules now show the actual contest mechanics associated with the move's description. Note: Contest Rules will be coming soon on the Reference!",
		],
	}, {
		name: "v1.9.7",
		description: [
			"Image uploading now allows drag & drop from computer's files.",
			"Bugfix: Reducing Max HP/Hit Dice on Pokémon and Trainers does not also decrease their current HP/Hit Dice.",
			"Bugfix: Some typos in move contest descriptions.",
		],
	}, {
		name: "v1.9.6",
		description: [
			"Added the following moves for playtesting from Generations 8 and 9: Clangorous Soul, Snap Trap, Steel Beam, Scale Shot, Meteor Beam, Misty Explosion, Grassy Glide, Burning Jealousy, Lash Out, Poltergeist, Corrosive Gas, Coaching, Triple Axel, Scorching Sands, Power Shift, Mystical Power, Bleakwind Storm, Wildbolt Storm, Sandsear Storm, Lunar Blessing, Take Heart, Chilly Reception, Trailblaze, Chilling Water, Hard Press, Alluring Voice, Temper Flare, Supercell Slam, Psychic Noise, Upper Hand.",
			"Wicked Blow and Surging Strikes: Removed the -5 penalty on to-hit roll.",
			"Bugfix: TM pages now show only the pokémon who learn the move as a TM.",
		],
	}, {
		name: "v1.9.5",
		description: [
			"Changed how pokémon forms are presented in stat blocks. Instead of being \"abilities\", the rules for how a pokémon's form changes is its own section. This helps clarify in the pokémon editor that pokémon may both have an ability and be able to change forms.",
		],
	}, {
		name: "v1.9.4",
		description: [
			"Bugfix: Decidueye level 10 moves are now starting moves, since min level is 10.",
			"Pokémon: Marshtomp and Swampert inherit the blindsight of Mudkip.",
			"New: Can now see the Move Power of moves on trainer pokémon, along with which power is being used for calculations.",
		],
	}, {
		name: "v1.9.3",
		description: [
			"Bugfix: Correct \"Skill Master\" feat to \"Skill Expert\", which allows it to appear in the list of feats Pokémon can learn.",
			"Bugfix: Visually load pages more consistently when scripting is slow or nonexistent.",
		],
	}, {
		name: "v1.9.2",
		description: [
			"Pokémon: Removed unofficial pokémon from the official pokémon list (Brawleon, Minereon, Droideon, Terreon, Specteon, Eeveon, Pesteon, Aereon, Drakeon, Toxeon, Rookite, and Belseraph). They can be added to your Fakémon library in the Settings menu.",
			"Pokémon: Revised ability lists. Added Neutralizing Gas and Stench to Weezing line, exchanged Early Bird for Wind Rider on Shiftry, exchanged Defiant for Competitive on Empoleon line, exchanged Vital Spirit for Tangled Feet on Mr. Rime.",
			"Reference: Revised rules for the Switch action/reaction to better account for double battles. When the Switch action is taken, it can be used to switch more than one pokémon. When the Switch reaction is taken, the trainer may switch any number of fainted pokémon during that round.",
			"Reference: Added rules for learning moves from TMs.",
		],
	}, {
		name: "v1.9.1",
		description: [
			"Reference: Fixed typos.",
		],
	}, {
		name: "v1.9.0",
		description: [
			"New: Fakémon evolution lines can now be created!",
		],
	}, {
		name: "v1.8.7",
		description: [
			"New: Settings menu! Currently has rules version and basic backup option.",
			"Added evolution details for pre-evolutions. Makes individual pokemon stat blocks self-sufficient.",
		],
	}, {
		name: "v1.8.6",
		description: [
			"Bug fix: Added missing TMs to Wartortle.",
		],
	}, {
		name: "v1.8.5",
		description: [
			"Reference: Added guidelines and recommendations for Encounters.",
			"Reference: Added note about Pokémon AC.",
			"Reference: Added range to Nurse Pokéchef feature.",
		],
	}, {
		name: "v1.8.4",
		description: [
			"Gallade can have Sharpness as an ability.",
			"Optimized pokémon file download when site loads.",
			"Bug fix: Fakémon notes fields render more securely.",
			"Technical: v2 of Pokémon Raw Data is provided at /pokemon/v2.json. This version removes evolution information.",
			"Technical: v1 of the Evolution Raw Data is provided at /evolutions/v1.json.",
		],
	}, {
		name: "v1.8.3",
		description: [
			"Bug fix: Fix for some mobile devices not allowing full scrolling.",
		],
	}, {
		name: "v1.8.2",
		description: [
			"Fakémon: Include a BST-to-Stat converter.",
			"Fakémon: Add general notes field.",
			"Fakémon: Add onboarding screen when you do not have any fakémon.",
			"Bug fix: Correct damage type of Flip Turn.",
		],
	}, {
		name: "v1.8.1",
		description: [
			"New: Fakémon artwork can be given attribution to their artists.",
			"Reference: Add Hidden Ability feat back to 2024 rules.",
			"Bug fix: Can now see bond levels on pokémon that do not have a picture.",
			"Bug fix: Fix sizes of Runerigus and Houndstone.",
		],
	}, {
		name: "v1.8.0",
		description: [
			"New: Custom Pokémon (aka Fakémon) navigator and editor.",
			"New: Fakémon can be added to trainer teams like regular Pokémon.",
			"Typo fix: Laser Focus",
		],
	}, {
		name: "v1.7.11",
		description: [
			"Bug fix: Correct Mimikyu's TM list.",
		],
	}, {
		name: "v1.7.10",
		description: [
			"Bug fix: Correct Ogerpon (Cornerstone) ability.",
			"Charizard TM list update: 28, 29 → 38, 39",
		],
	}, {
		name: "v1.7.9",
		description: [
			"Bug fix: Allow 2018 natures to be selectable for pokemon.",
			"Bug fix: Reduced visual clutter when defining a custom nature.",
			"Typo fix: Cheerful 2018 nature now shows corrected attribute modifications.",
		],
	}, {
		name: "v1.7.8",
		description: [
			"New: Can upload custom images of your pokemon.",
			"Bug fix: Fix Super Rod item descriotion.",
			"Bug fix: Fix Mystical Fire contest effect.",
			"Bug fix: Exeggcute can properly evolve to Alolan Exeggutor.",
			"Bug fix: Removed bad TM ids from several pokémons' move lists.",
			"Typo fixes: Decorate move and Spicy Extract move.",
			"Clarify Supersweet Syrup ability.",
		],
	}, {
		name: "v1.7.7",
		description: [
			"Show which abilities on a Pokémon are hidden.",
		],
	}, {
		name: "v1.7.6",
		description: [
			"Bug fix: Bispharp should have 3 evolutionary stages.",
			"Bug fix: Corrected some egg groups (e.g. water-1 to water 1)",
			"Reference: Added missing ditto, undiscovered group, and gendered species breeding rules.",
			"Reference: Added comprehensive glossary of egg groups and the pokémon in them.",
		],
	}, {
		name: "v1.7.5",
		description: [
			"Clarify range of Magnetic Flux.",
			"Update Arceus's abilities to match the original PHB.",
			"Add Epic Boons reference page in the D&D PHB.",
		],
	}, {
		name: "v1.7.4",
		description: [
			"Bug fix: Minior learns Solar Beam (TM 22) as a TM, not Dragon Claw (TM 2).",
			"Bug fix: Zygarde learns Thousand Arrows, Thousand Waves, and Core Enforcer.",
			"Visual update on fractional SR (1/2 becomes ½).",
		],
	}, {
		name: "v1.7.3",
		description: [
			"Alphabetize types list.",
			"Clarify whom a kind of rest benefits when resting trainers or pokémon.",
		],
	}, {
		name: "v1.7.2",
		description: [
			"New: Can perform a Long Rest, Short Rest, and Pokécenter rest for trainers and their pokémon.",
			"Improved type tags with colors and icons.",
			"Improved gender ratio bar on Pokémon cards.",
		],
	}, {
		name: "v1.7.1",
		description: [
			"Bug fix: Fix Flower Trick crashing trainer page",
		],
	}, {
		name: "v1.7.0",
		description: [
			"New: Can customize pokémon size, hit dice, movement, and senses (\"Advanced\" options in the editor).",
			"New: Can manage Pokémons' experience points.",
			"New: Can manage Pokémons' bond level and points.",
			"New: Can assign expertise to skills.",
			"Bug fix: Fixed Chesnaught size.",
			"Reference: Match evolution rules of the 2018 rules to the PHB.",
			"Adjusted the level requirements for some of the Hisuian Pokémon.",
		],
	}, {
		name: "v1.6.8",
		description: [
			"Match item prices to those found in the original Player Handbook.",
			"Add missing trainer gear and Pokémon-specific held items.",
		],
	}, {
		name: "v1.6.7",
		description: [
			"Bug fix: Added missing moves to Toxtricity, Espathra, Hydrapple, and Raging Bolt.",
		],
	}, {
		name: "v1.6.6",
		description: [
			"Bug fix: Fixed evolution options for Gloom and Clamperl.",
		],
	}, {
		name: "v1.6.5",
		description: [
			"Bug fix: Removed undefined moves on Scyther and Tangela.",
		],
	}, {
		name: "v1.6.4",
		description: [
			"Can view range, time, and duration of moves that your Pokémon have learned.",
			"On move pages, can view a list of what Pokémon can learn those moves.",
			"Bug fix: Trainer path resource should not appear editable when trainer is read-only.",
		],
	}, {
		name: "v1.6.3",
		description: [
			"New: Can manage feats on trainers and Pokémon.",
		],
	}, {
		name: "v1.6.2",
		description: [
			"Bug fix: No longer persists specializations or trainer path if editing is cancelled.",
		],
	}, {
		name: "v1.6.1",
		description: [
			"References: Fixed typos.",
			"Bug fix: Show correct hit dice on trainer profile page.",
		],
	}, {
		name: "v1.6.0",
		description: [
			"New: Can specify trainer specializations.",
			"New: Can specify trainer path, or create a custom path.",
			"New: Can manage trainer path resources, such as Battle Dice or Shadow Points.",
			"Show all save and skill modifiers rather than just the proficient ones.",
		],
	}, {
		name: "v1.5.5",
		description: [
			"Bug fix: Remove extra info on the Night Shade move",
		],
	}, {
		name: "v1.5.4",
		description: [
			"Better layout for mobile landscape mode.",
			"References: Added Shiny Pokémon.",
			"In trainer pokémon editor, moves are now separated by whether the pokémon can learn them at their current level.",
		],
	}, {
		name: "v1.5.3",
		description: [
			"Bug Fix: Move to-hit, DC, and damage now calculated appropriately when adding a new Pokémon to the team",
		],
	}, {
		name: "v1.5.2",
		description: [
			"Moves: Added Ice Spinner for Cetitan.",
			"References: Added Terrain Effects",
		],
	}, {
		name: "v1.5.1",
		description: [
			"References: Fixed typos.",
		],
	}, {
		name: "v1.5.0",
		description: [
			"New: Added toggle in References section for toggling between the original \"2018\" rules and the updated \"2024\" rules.",
			"References: All original rules have been reprinted under the \"2018\" toggle.",
			"References: Added Introduction.",
			"References: Added Legendary/Boss Battles.",
			"Items: Added Capture Styler.",
		],
	}, {
		name: "v1.4.7",
		description: [
			"References: Include page for leveling up trainers.",
			"Items: Added Pokédex",
		],
	}, {
		name: "v1.4.6",
		description: [
			"References: Include note that Pokemon gain HP when levelling up.",
		],
	}, {
		name: "v1.4.5",
		description: [
			"Bug fix: Fix Shaymin Sky's ability",
			"Bug fix: Fix sprites for the different Oricorio forms",
			"Bug fix: Fix Pumpkaboo's and Gourgeist's evolution descriptions",
			"Bug fix: Urshifu Rapid Strike should have Surging Strikes",
			"Bug fix: Galarian Slowking requires a Galarica Wreath to evolve",
			"Bug fix: Galarian Zen Mode changes stats that are more faithful to Pokémon lore",
			"Bug fix: Calyrex Rider forms have their signature moves now",
			"Reference: Update ASI bonus for leveling Pokémon",
			"Items: Added Leek, DNA Splicer, and Galarica Wreath",
		],
	}, {
		name: "v1.4.4",
		description: [
			"Bug fix: Use correct Perrserker abilities.",
		],
	}, {
		name: "v1.4.3",
		description: [
			"Added trainer gear to items, including the trainer's license, key stone, z-ring, dynamax band, tera orb, and modern adventuring equipment.",
		],
	}, {
		name: "v1.4.2",
		description: [
			"Added Pokémon: Origin Forme Dialga and Palkia, Bloodmoon Ursaluna",
		],
	}, {
		name: "v1.4.1",
		description: [
			"Display move name for TMs Pokémon can learn",
			"Better messaging if scripting is disabled",
		],
	}, {
		name: "v1.4.0",
		description: [
			"Added an Accessibility Statement and Privacy Policy.",
			"Added Github and Discord links to footer.",
			"General forms overhaul, improving the spacing of the UI for better browser and mobile compatibility.",
			"Multiple accessibility enhancements (skip links, headings, focus management).",
			"Bug fix: Poliwhirl can evolve into Politoed.",
		],
	}, {
		name: "v1.3.4",
		description: [
			"Bug fix: When Pokémon evolve, their type now evolves as well.",
		],
	}, {
		name: "v1.3.3",
		description: [
			"Added Pokémon: Walking Wake, Iron Leaves, Hydrapple line, Sinistcha line, the Loyal Three, Ogerpon, Gouging Fire, Raging Bolt, Iron Boulder, Iron Crown, Terapagos, Pecharunt",
		],
	}, {
		name: "v1.3.2",
		description: [
			"Bug fix: Sunny Castform uses correct sprite",
		],
	}, {
		name: "v1.3.1",
		description: [
			"Added Pokémon: Galarian Articuno, Galarian Zapdos, Galarian Moltres",
			"Added reference: Breeding",
		],
	}, {
		name: "v1.3.0",
		description: [
			"New: Items section, documenting different items made for the 5e ruleset",
			"New: Inventory and Held Item management in the Trainer editor",
			"Bug fix: Pokémon with no skill or saving throw proficiencies now get properly added to trainer rosters",
		],
	}, {
		name: "v1.2.5",
		description: [
			"Added references: Abilities",
			"New: Can give any pokémon any ability in the editor for full flexibility",
		],
	}, {
		name: "v1.2.4",
		description: [
			"Bug fix: References on mobile is now scrollable.",
		],
	}, {
		name: "v1.2.3",
		description: [
			"Added Pokémon: Great Tusk, Scream Tail, Brute Bonnet, Flutter Mane, Slither Wing, Sandy Shocks, Iron Treads, Iron Bundle, Iron Hands, Iron Jugulis, Iron Moth, Iron Thorns, Baxcalibur line, Gholdengo line, Wo-Chien, Chien-Pao, Ting-Lu, Chi-Yu, Roaring Moon, Iron Valiant, Koraidon, Miraidon",
			"New: When choosing Pokemon moves, moves the Pokémon can learn naturally are at the top of the list.",
		],
	}, {
		name: "v1.2.2",
		description: [
			"Added references: Catching Pokémon, Bonds, Fainting and Healing, Weather, Combat, and Feats",
		],
	}, {
		name: "v1.2.1",
		description: [
			"Bug fix: Better fit non-square trainer avatar images",
		],
	}, {
		name: "v1.2.0",
		description: [
			"New: Can upload an image of a trainer.",
			"New: Can edit a trainer's species, gender, age, home region, and background.",
			"Nature list for trainer Pokémon now includes all 25 standard natures.",
		],
	}, {
		name: "v1.1.9",
		description: [
			"Added Pokemon: Cyclizar, Orthworm, Glimmora line, Houndstone line, Flamigo, Cetitan line, Veluza, Dondozo, Tatsugiri, Clodsire line, Farigiraf, Kingambit, Paldean Tauros",
		],
	}, {
		name: "v1.1.8",
		description: [
			"Added Pokemon: Wugtrio line, Bombirdier, Palafin line, Revavroom line",
		],
	}, {
		name: "v1.1.7",
		description: [
			"Added Pokemon: Armarouge and Ceruledge line, Bellibolt line, Kilowattrel line, Mabosstif line, Grafaiai line, Brambleghast line, Toedscruel line, Klawf, Scovillain line, Rabsca line, Espathra line, Tinkaton line",
		],
	}, {
		name: "v1.1.6",
		description: [
			"Added Pokemon: Lokix line, Pawmot line, Maushold line, Dachsbun line, Arboliva line, Squawkabilly, Garganacl line",
		],
	}, {
		name: "v1.1.5",
		description: [
			"Bug fix: Trainers cannot (yet) be inflicted with status effects",
		],
	}, {
		name: "v1.1.4",
		description: [
			"Added Pokemon: Skeledirge line, Quaquaval line, Oinkologne line, Spidops line",
			"Added References: Damage Types, Natures",
			"Improved gender ratio display",
		],
	}, {
		name: "v1.1.3",
		description: [
			"Can make trainer pokémon shiny",
		],
	}, {
		name: "v1.1.2",
		description: [
			"Bug fix: Riolu evolves into Lucario",
		],
	}, {
		name: "v1.1.1",
		description: [
			"Bug fix: Maintain list position when pokemon, move, or TM is selected",
		],
	}, {
		name: "v1.1.0",
		description: [
			"New References section, for Pokemon 5e rules",
			"Overhauled top menu bar",
			"Trainer pokemon can specify non-volatile conditions that afflict them",
		],
	}, {
		name: "v1.0.5",
		description: [
			"Added Hisuian Pokemon and moves they learn on level up",
			"Reduce size of pokemon download file by 25%",
		],
	}, {
		name: "v1.0.4",
		description: [
			"Added Pokemon: Zacian, Zamazenta, Eternatus, Urshifu line, Zarude, Regieleki, Regidrago, Glastrier, Spectrier, Calyrex",
			"Added Moves: Behemoth Bash, Behemoth Blade, Dragon Energy, Dynamax Cannon, Eternabeam, Jungle Healing, Surging Strikes, Thunder Cage, Wicked Blow",
		],
	}, {
		name: "v1.0.3",
		description: [
			"Added Pokemon: Frosmoth line, Stonjourner, Eiscue, Indeedee, Morpeko, Copperajah line, Dracozolt, Arctozolt, Dracovish, Arctovish, Dragapult line, Archaludon line",
			"Added Moves: Aura Wheel, Bolt Beak, Breaking Swipe, Dragon Darts, Electro Shot, Fishious Rend, Snowscape",
		],
	}, {
		name: "v1.0.2",
		description: [
			"Added Pokemon: Polteageist line, Hatterene line, Grimmsnarl line",
			"Added Moves: Tea Time, Life Dew, Magic Powder, False Surrender, Spirit Break",
		],
	}, {
		name: "v1.0.1",
		description: [
			"Bug fix: Custom natures now appear in pokemon editor",
			"Bug fix: HP fields better respect size of the number",
		],
	}, {
		name: "v1.0.0",
		description: [
			"Pokemon reference, including basic stats, movesets, and evolutionary lines.",
			"Move reference, including description and contest stats.",
			"TM reference, including list of pokemon that can learn them.",
			"Trainer app, with the ability to create a team of pokemon and manage their current stats.",
		],
	} ],
	groups: [ {
		name: "v1.12",
		highlight: "Level Up & Tags!",
		description: "New Level Up button allows you to more easily level up trainers and pokémon, increasing their HP, allowing you to choose features and ability score increases, and review new perks. Other quality of life features include tagging trainers, pokémon, and fakémon for better organization, and a Transfer Pokémon option that lets trainers trade pokémon, or DMs transfer caught pokémon.",
	}, {
		name: "v1.11",
		highlight: "Custom Abilities & STAB!",
		description: "Custom Abilities can now be created for Fakémon, and multiple abilities can be assigned to trainers' pokémon. Additionally, thanks to community feedback, STAB has been updated to use Proficiency Bonus. Plus, it can be customized now.",
	}, {
		name: "v1.10",
		highlight: "Encounters, Translations, TMs!",
		description: "This marks the start of four different things coming together thanks to help from the community: an Encounter Tool for creating random wild encounters, different language translations, TM update incorporating new generations, and rules for Pokémon Contests.",
	}, {
		name: "v1.9",
		highlight: "Custom Evolutions!",
		description: "Fakémon can now be given custom evolution lines! Fakémon can evolve into other fakémon or integrate with canon pokémon. Additionally, you can specify a number of possible conditions for evolution (such as by level, with an item, and more).",
	}, {
		name: "v1.8",
		highlight: "Custom Pokémon!",
		description: "You can now create custom Pokémon (aka, \"Fakémon\")! Fakémon can have customized move pools, list of abilities, stat blocks, artwork, and more. They can be shared with friends via their IDs and added as part of trainer teams.",
	}, {
		name: "v1.7",
		highlight: "More Pokémon Customization!",
		description: "Pokémon have more Advanced options in the editor, allowing you to specify custom size, hit die, movement, and senses. Additionally, experience and bond can be managed, as well as expertise for skill proficiencies.",
	}, {
		name: "v1.6",
		highlight: "Trainer Paths & Specializations!",
		description: "Trainers can now specify type specializations, chosen path, and feats. Type bonuses are applied to the corresponding Pokémon, and path resources (such as Shadow Points) can be managed.",
	}, {
		name: "v1.5",
		highlight: "Original vs Updated Rules Toggle!",
		description: "Adds all of the original rules from the Pokémon 5e handbook, under a toggle that switches between the original rules and updated rules.",
	}, {
		name: "v1.4",
		highlight: "General editor enhancements!",
		description: "Overhauls the trainer editor for better browser and mobile compatibility, and enhances the overall accessibility of the app.",
	}, {
		name: "v1.3",
		highlight: "Added items!",
		description: "Adds items reference and the ability to manage items for both trainers and their Pokémon.",
	}, {
		name: "v1.2",
		highlight: "Added trainer biographies!",
		description: "Adds ability to edit trainers' biographical information and avatar.",
	}, {
		name: "v1.1",
		highlight: "Added references!",
		description: "Adds reference material for general rules of Pokemon 5e and all standard Paldean Pokémon.",
	}, {
		name: "v1.0",
		highlight: "Initial release!",
		description: "Initial version of the app. Includes reference material for pokemon, moves, and TMs, as well as the ability to manage trainers and pokemon to a basic level.",
	} ],
}

export const currentVersion = versionHistory.versions[0].name
export const currentHighlight = versionHistory.groups[0].highlight

export const getVersionsForGroup = (group: VersionHistory["groups"][number]): VersionHistory["versions"] =>
	versionHistory.versions.filter((it) => it.name.startsWith(`${group.name}.`))
