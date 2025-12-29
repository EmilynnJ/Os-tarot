CREATE TABLE `persona_configs` (
	`version` varchar(32) NOT NULL,
	`name` text NOT NULL,
	`toneRules` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `persona_configs_version` PRIMARY KEY(`version`)
);
--> statement-breakpoint
CREATE TABLE `readings` (
	`id` varchar(36) NOT NULL,
	`question` text NOT NULL,
	`spreadType` varchar(32) NOT NULL,
	`cards` text NOT NULL,
	`interpretationText` text NOT NULL,
	`avatarMediaUrl` text,
	`personaVersion` varchar(32),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `readings_id` PRIMARY KEY(`id`)
);
