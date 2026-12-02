-- AlterTable
ALTER TABLE `department_branches` ADD COLUMN `checker_id_2` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `department_branches` ADD CONSTRAINT `department_branches_checker_id_2_fkey` FOREIGN KEY (`checker_id_2`) REFERENCES `users`(`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;
