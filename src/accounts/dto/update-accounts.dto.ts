import { PartialType, OmitType } from "@nestjs/mapped-types";
import { CreateAccountsDto } from "./create-accounts.dto.js";

export class UpdateAccountsDto extends PartialType(
    OmitType(CreateAccountsDto, ["user_id", "balance"] as const)
) {}