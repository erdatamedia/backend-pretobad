import { Body, Controller, Post } from '@nestjs/common';
import { PredictService } from './predict.service';
import { PredictDto } from './predict.dto';

@Controller('predict')
export class PredictController {
  constructor(private readonly predictService: PredictService) {}

  @Post()
  getPrediction(@Body() body: PredictDto) {
    const { litter_size, umur_induk } = body;

    const totalBobot = this.predictService.predictTotalWeight(litter_size, umur_induk);

    return {
      status: true,
      message: 'Prediksi berhasil dihitung',
      data: {
        litter_size,
        umur_induk,
        prediksi_bobot: totalBobot,
      },
    };
  }
}