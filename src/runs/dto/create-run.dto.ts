import { IsIn, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateRunDto {
  @IsIn(['full_pipeline'])
  kind!: 'full_pipeline';

  @IsString()
  @MinLength(3)
  @MaxLength(4000)
  prompt!: string;
}
