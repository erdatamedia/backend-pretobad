import { Injectable } from '@nestjs/common';

@Injectable()
export class PredictService {
  /**
   * Menghitung prediksi total bobot anak domba setelah lahir
   * @param litterSize Jumlah anak domba lahir
   * @param umurInduk Umur induk dalam bulan
   * @returns Total bobot prediksi (dalam kg), dibulatkan 3 desimal
   */
  predictTotalWeight(litterSize: number, umurInduk: number): number {
    const result = 1.582 + (1.205 * litterSize) + (0.177 * umurInduk);
    return parseFloat(result.toFixed(3));
  }
}