

import { IsInt, Min } from 'class-validator';

export class PredictDto {
  @IsInt({ message: 'Litter size harus berupa angka bulat' })
  @Min(1, { message: 'Litter size minimal 1' })
  litter_size: number;

  @IsInt({ message: 'Umur induk harus berupa angka bulat' })
  @Min(1, { message: 'Umur induk minimal 1 bulan' })
  umur_induk: number;
}