import { IsInt, Min } from "class-validator";

export class CreatePlayerDto {

    @IsInt()
    targetId: number;

    @IsInt()
    @Min(1)
    amount: number


}
