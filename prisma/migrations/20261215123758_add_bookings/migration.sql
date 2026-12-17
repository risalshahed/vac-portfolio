-- CreateTable
CREATE TABLE `bookings` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slot_utc` DATETIME(0) NOT NULL,
    `time_zone` VARCHAR(64) NULL,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(254) NOT NULL,
    `phone` VARCHAR(40) NOT NULL,
    `address` VARCHAR(200) NOT NULL,
    `company` VARCHAR(120) NOT NULL,
    `designation` VARCHAR(100) NULL,
    `website` VARCHAR(200) NULL,
    `service` VARCHAR(100) NOT NULL,
    `details` TEXT NOT NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `bookings_slot_utc_key`(`slot_utc`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
