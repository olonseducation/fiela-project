import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-2 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-4 border-amber-800 bg-[#faf6f1] shadow-2xl overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fiela-terms-title"
          >
            <div className="shrink-0 bg-amber-800 px-4 py-3 text-center text-amber-50 sm:px-6 sm:py-4">
              <h2
                id="fiela-terms-title"
                className="font-[Coiny] text-xl tracking-wide sm:text-2xl"
              >
                Ketentuan Penggunaan
              </h2>
              <p className="mt-0.5 font-serif text-xs italic text-amber-200 sm:text-sm">
                Terms of Use
              </p>
            </div>

            <div className="min-h-0 space-y-6 overflow-y-auto overscroll-contain px-4 py-5 font-[Nunito] text-sm leading-6 text-amber-950 touch-pan-y sm:space-y-8 sm:px-6 sm:py-6 sm:text-base sm:leading-7">
              <section
                aria-labelledby="fiela-terms-id-heading"
                className="space-y-3 sm:space-y-4"
              >
                <div className="border-b-2 border-amber-200 pb-2">
                  <h3
                    id="fiela-terms-id-heading"
                    className="font-[Coiny] text-lg leading-tight text-amber-900 sm:text-xl"
                  >
                    Bahasa Indonesia
                  </h3>
                  <p className="mt-1 text-xs font-bold tracking-wide text-amber-700/80">
                    Diperbarui: 31 Desember 2026
                  </p>
                </div>
                <p>
                  Ketentuan ini menjelaskan penggunaan aplikasi FIELA yang
                  dikembangkan oleh OLONS Education. Dengan menggunakan FIELA,
                  pengguna diharapkan mengikuti ketentuan berikut.
                </p>
                <h4 className="pt-1 font-bold">1. Tentang FIELA</h4>
                <p>
                  FIELA adalah aplikasi pembelajaran bahasa Inggris interaktif
                  yang menyediakan cerita, kosakata, latihan pelafalan, kuis,
                  progres belajar, dan penghargaan. Satu perangkat dapat
                  digunakan bergantian oleh beberapa siswa sesuai pengaturan
                  kegiatan belajar.
                </p>
                <h4 className="pt-1 font-bold">
                  2. Penggunaan dan akses saat ini
                </h4>
                <p>
                  Sampai saat ini, tautan situs FIELA dibagikan secara terbatas
                  kepada guru, dosen, perpustakaan universitas dan beberapa
                  pihak lain. FIELA tidak menyediakan pendaftaran akun siswa dan
                  tidak memverifikasi identitas orang tua, wali, atau
                  pendamping. Anak sebaiknya menggunakan FIELA dalam kegiatan
                  yang didampingi orang dewasa yang bertanggung jawab.
                </p>
                <h4 className="pt-1 font-bold">
                  3. Akses guru, pendamping, dan wali murid
                </h4>
                <p>
                  Akses khusus diberikan setelah disetujui pengelola FIELA.
                  Pengguna yang mendapat akses dapat membuka pulau yang terkunci
                  serta meninjau cerita, kosakata, kuis, dan halaman materi
                  lainnya untuk persiapan atau pendampingan belajar. Aktivitas
                  dalam mode pratinjau tidak disimpan sebagai progres maupun
                  skor siswa.
                </p>
                <p>
                  Pengguna bertanggung jawab menjaga kerahasiaan akun dan kata
                  sandinya serta tidak membagikannya kepada orang lain.
                  Pengelola dapat menonaktifkan akses apabila akun digunakan di
                  luar tujuan tersebut atau melanggar ketentuan ini.
                </p>
                <h4 className="pt-1 font-bold">
                  4. Skor, penghargaan, dan latihan
                </h4>
                <p>
                  Skor dan penghargaan di FIELA merupakan umpan balik untuk
                  mendukung proses belajar. Keduanya bukan nilai resmi sekolah,
                  penilaian profesional, atau jaminan atas tingkat kemampuan
                  tertentu.
                </p>
                <p>
                  Hasil latihan pelafalan dapat berbeda bergantung pada
                  mikrofon, perangkat, peramban, lingkungan, dan layanan
                  pengenalan suara yang digunakan. Izin mikrofon bersifat
                  pilihan; fitur yang memerlukannya mungkin tidak dapat
                  digunakan jika izin ditolak.
                </p>
                <h4 className="pt-1 font-bold">5. Penggunaan materi</h4>
                <p>
                  Materi FIELA disediakan untuk kegiatan belajar melalui
                  aplikasi. Pengguna tidak boleh menyalin, menerbitkan ulang,
                  menjual, atau menyebarkan materi di luar penggunaan tersebut
                  tanpa izin dari pengelola atau pemegang hak terkait.
                </p>
                <h4 className="pt-1 font-bold">6. Layanan dan perubahan</h4>
                <p>
                  Pengelola dapat memperbarui materi, fitur, dan ketentuan
                  FIELA. Aplikasi dapat mengalami gangguan atau tidak tersedia
                  sementara karena pemeliharaan, kendala jaringan, perangkat,
                  atau layanan yang digunakan aplikasi.
                </p>
                <h4 className="pt-1 font-bold">7. Privasi dan kontak</h4>
                <p>
                  Penggunaan FIELA juga berkaitan dengan Kebijakan Privasi, yang
                  menjelaskan informasi dan progres belajar yang diproses.
                  Pertanyaan tentang penggunaan FIELA dapat disampaikan melalui
                  menu Kontak Pengembang.
                </p>
              </section>

              <div className="h-px w-full bg-amber-200" aria-hidden="true" />

              <section
                aria-labelledby="fiela-terms-en-heading"
                className="space-y-3 text-amber-900/90 sm:space-y-4"
              >
                <div className="border-b-2 border-amber-200 pb-2">
                  <h3
                    id="fiela-terms-en-heading"
                    className="font-[Coiny] text-lg leading-tight text-amber-900 sm:text-xl"
                  >
                    English
                  </h3>
                  <p className="mt-1 text-xs font-bold tracking-wide text-amber-700/80">
                    Updated: December 31, 2026
                  </p>
                </div>
                <p>
                  These terms explain how to use FIELA, an application developed
                  by OLONS Education. By using FIELA, users are expected to
                  follow the terms below.
                </p>
                <h4 className="pt-1 font-bold">1. About FIELA</h4>
                <p>
                  FIELA is an interactive English-learning application with
                  stories, vocabulary, pronunciation practice, quizzes, learning
                  progress, and rewards. Several students may take turns using
                  one device, depending on how a learning activity is organized.
                </p>
                <h4 className="pt-1 font-bold">2. Current use and access</h4>
                <p>
                  So far, the FIELA website link has been shared on a limited
                  basis with teachers, academic supervisors, a university
                  library and several other parties. FIELA does not provide
                  student account registration or verify the identity of a
                  parent, guardian, or companion. Children should use FIELA as
                  part of an activity accompanied by a responsible adult.
                </p>
                <h4 className="pt-1 font-bold">
                  3. Teacher, companion, and parent access
                </h4>
                <p>
                  Special access is granted with the FIELA administrator’s
                  approval. Approved users can unlock islands and review
                  stories, vocabulary, quizzes, and other learning materials to
                  prepare for or support learning. Activity in preview mode is
                  not saved as student progress or scores.
                </p>
                <p>
                  Users are responsible for keeping their account credentials
                  confidential and must not share them with others. The
                  administrator may disable access if an account is used for
                  another purpose or in violation of these terms.
                </p>
                <h4 className="pt-1 font-bold">
                  4. Scores, rewards, and practice
                </h4>
                <p>
                  FIELA scores and rewards provide feedback to support learning.
                  They are not official school grades, professional assessments,
                  or guarantees of a particular level of ability.
                </p>
                <p>
                  Pronunciation practice results may vary depending on the
                  microphone, device, browser, surroundings, and speech
                  recognition service. Microphone access is optional; features
                  that require it may be unavailable if permission is denied.
                </p>
                <h4 className="pt-1 font-bold">5. Use of learning materials</h4>
                <p>
                  FIELA materials are provided for learning through the
                  application. Users may not copy, republish, sell, or
                  distribute the materials outside that use without permission
                  from the administrator or the relevant rights holder.
                </p>
                <h4 className="pt-1 font-bold">6. Service and changes</h4>
                <p>
                  The administrator may update FIELA’s materials, features, and
                  terms. The application may be temporarily interrupted or
                  unavailable because of maintenance, network or device issues,
                  or services used by the application.
                </p>
                <h4 className="pt-1 font-bold">7. Privacy and contact</h4>
                <p>
                  Use of FIELA is also covered by the Privacy Policy, which
                  explains how information and learning progress are processed.
                  Questions about using FIELA can be sent through the Developer
                  Contact menu.
                </p>
              </section>
            </div>

            <div className="shrink-0 border-t-2 border-amber-200 bg-amber-100 px-4 py-3 sm:px-6">
              <Button
                onClick={onClose}
                className="mx-auto block min-h-11 rounded-xl bg-amber-700 px-8 font-[Coiny] text-base text-white shadow-md transition-transform hover:bg-amber-800 active:scale-95 sm:text-lg"
              >
                Tutup / Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
