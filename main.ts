// Apakah semua air sama? Satu baris jawaban, dalam Bahasa Indonesia.
//
// Air selalu tampak sama di gelas: bening, tenang, tak berwarna. Tapi
// begitu dipakai, ketiganya menolak disamakan — laut menolak diminum,
// air mata menolak dijual, dan air keran menolak dipercaya. Tiga
// penolakan itu yang membuktikan jawabannya: tidak, tidak semua air
// sama. Leluconnya ada pada susunan tiga hal yang sama-sama bening
// namun sama-sama tidak bisa diperlakukan sama.
//
// Apa yang dilakukan file ini, dalam satu kalimat: ia mengambil baris
// jadi di atas dan menyimpannya sebagai entry.txt, tidak lebih —
// tidak ada masukan yang dibaca, tidak ada pilihan yang dibuat di
// sini, penulisannya sudah selesai sebelum program ini berjalan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak — sama-sama bening, tapi air laut tak bisa diminum, air mata tak bisa dijual, dan air keran tak bisa dipercaya.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
