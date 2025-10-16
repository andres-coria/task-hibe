import { z } from "zod";
import { Status, Currency } from "../types/enums";

export const StatusEnum = z.enum(Status);
export type StatusType = z.infer<typeof StatusEnum>;

export const CurrencyEnum = z.enum(Currency);
export type CurrencyType = z.infer<typeof CurrencyEnum>;