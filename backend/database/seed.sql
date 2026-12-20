USE belajarpas;
INSERT INTO learning_styles (style_code,style_name,description,tips) VALUES
('visual','Visual','Kamu cenderung lebih mudah memahami informasi lewat gambar, warna, diagram, dan susunan yang bisa dilihat.','["Gunakan mind map untuk merangkum materi.","Buat catatan dengan warna berbeda.","Manfaatkan diagram dan infografis.","Gunakan video pembelajaran sebagai pendukung."]'),
('auditori','Auditori','Kamu cenderung lebih mudah memahami informasi lewat penjelasan lisan, percakapan, dan mendengarkan.','["Coba jelaskan ulang materi dengan suaramu sendiri.","Belajar bersama teman dan diskusikan topiknya.","Rekam rangkuman untuk didengarkan kembali.","Cari penjelasan audio atau video yang jelas."]'),
('kinestetik','Kinestetik','Kamu cenderung lebih mudah memahami informasi saat aktif mencoba, bergerak, dan mempraktikkan sesuatu.','["Pecah sesi belajar dengan praktik singkat.","Gunakan kartu belajar dan susun ulang isinya.","Coba eksperimen atau latihan soal langsung.","Buat contoh nyata dari konsep yang dipelajari."]')
ON DUPLICATE KEY UPDATE style_name=VALUES(style_name),description=VALUES(description),tips=VALUES(tips);
INSERT INTO quiz_questions (question_number,question_text) VALUES
(1,'Ketika mempelajari materi baru, cara yang paling kamu sukai adalah?'),
(2,'Saat mencatat penjelasan di kelas, kamu biasanya lebih suka…'),
(3,'Kalau harus mengingat informasi penting, apa yang paling membantu?'),
(4,'Ketika mengerjakan tugas yang terasa sulit, kamu cenderung…'),
(5,'Cara belajar kelompok yang paling kamu nikmati adalah…'),
(6,'Saat mempersiapkan ujian, kegiatan yang terasa paling membantu adalah…'),
(7,'Kalau membaca instruksi untuk melakukan sesuatu yang baru, kamu lebih suka…'),
(8,'Setelah belajar satu topik, cara terbaik untuk mengecek pemahamanmu adalah…')
ON DUPLICATE KEY UPDATE question_text=VALUES(question_text);
INSERT INTO quiz_options (question_id,option_text,learning_style)
SELECT q.id,o.option_text,o.learning_style FROM (
 SELECT 1 n,'Melihat gambar, diagram, atau rangkuman berwarna.' option_text,'visual' learning_style UNION ALL SELECT 1,'Mendengarkan penjelasan guru atau berdiskusi.','auditori' UNION ALL SELECT 1,'Mencoba langsung lewat latihan atau praktik.','kinestetik'
 UNION ALL SELECT 2,'Membuat catatan rapi dengan warna dan simbol.','visual' UNION ALL SELECT 2,'Mencatat poin penting yang dijelaskan lisan.','auditori' UNION ALL SELECT 2,'Mencatat sambil mencoba contoh yang diberikan.','kinestetik'
 UNION ALL SELECT 3,'Membayangkan bentuk, warna, atau posisi informasinya.','visual' UNION ALL SELECT 3,'Mengulang informasi itu dengan mengucapkannya.','auditori' UNION ALL SELECT 3,'Mencoba menggunakannya dalam kegiatan nyata.','kinestetik'
 UNION ALL SELECT 4,'Membuat peta konsep untuk melihat hubungan idenya.','visual' UNION ALL SELECT 4,'Bertanya dan membicarakan soal itu dengan orang lain.','auditori' UNION ALL SELECT 4,'Mencoba beberapa cara sampai menemukan jawabannya.','kinestetik'
 UNION ALL SELECT 5,'Menyusun catatan atau diagram bersama.','visual' UNION ALL SELECT 5,'Saling menjelaskan dan membahas materi.','auditori' UNION ALL SELECT 5,'Mengerjakan latihan atau proyek bersama.','kinestetik'
 UNION ALL SELECT 6,'Melihat kembali ringkasan, tabel, atau diagram.','visual' UNION ALL SELECT 6,'Mendengarkan penjelasan atau membahas soal.','auditori' UNION ALL SELECT 6,'Mengerjakan latihan soal dan simulasi.','kinestetik'
 UNION ALL SELECT 7,'Membaca langkahnya sambil melihat ilustrasi.','visual' UNION ALL SELECT 7,'Mendengarkan seseorang membacakan langkah-langkahnya.','auditori' UNION ALL SELECT 7,'Langsung mengikuti langkahnya sambil mencoba.','kinestetik'
 UNION ALL SELECT 8,'Membuat sketsa atau diagram ringkas.','visual' UNION ALL SELECT 8,'Menceritakan kembali inti topiknya.','auditori' UNION ALL SELECT 8,'Menyelesaikan contoh soal atau membuat sesuatu.','kinestetik'
) o JOIN quiz_questions q ON q.question_number=o.n
ON DUPLICATE KEY UPDATE option_text=VALUES(option_text);

