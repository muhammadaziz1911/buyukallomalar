
import { Category, Question } from './types';

export const ADMIN_CREDENTIALS = {
  login: 'Admin123',
  password: 'qwerty123'
};

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: '1',
    category: Category.ALLOMALAR,
    text: 'Amir Temur davlat boshqaruvida qaysi tamoyilni asosiy deb bilgan?',
    options: { A: 'Nasl-nasab', B: 'Kuch', C: 'Adolat va tartib', D: 'Boylik' },
    correctAnswer: 'C'
  },
  {
    id: '2',
    category: Category.ALLOMALAR,
    text: '“Temur tuzuklari” asarida nechta asosiy qoida mavjud?',
    options: { A: '10', B: '12', C: '15', D: '18' },
    correctAnswer: 'B'
  },
  {
    id: '3',
    category: Category.ALLOMALAR,
    text: 'Amir Temur qaysi shaharni ilm-fan markaziga aylantirgan?',
    options: { A: 'Buxoro', B: 'Shahrisabz', C: 'Samarqand', D: 'Hirot' },
    correctAnswer: 'C'
  },
  {
    id: '4',
    category: Category.ALLOMALAR,
    text: 'Alisher Navoiy “Xamsa”ni yozish orqali nimani isbotlamoqchi bo‘lgan?',
    options: { A: 'Fors adabiyotini', B: 'Turk tilining qudratini', C: 'Diniy ustunlikni', D: 'Siyosiy fikrni' },
    correctAnswer: 'B'
  },
  {
    id: '5',
    category: Category.ALLOMALAR,
    text: '“Muhokamat ul-lug‘atayn” asari nimaga bag‘ishlangan?',
    options: { A: 'Din', B: 'Tarix', C: 'Til qiyosi', D: 'Falsafa' },
    correctAnswer: 'C'
  },
  {
    id: '6',
    category: Category.ALLOMALAR,
    text: 'Alisher Navoiy qaysi shaharda vafot etgan?',
    options: { A: 'Samarqand', B: 'Buxoro', C: 'Hirot', D: 'Toshkent' },
    correctAnswer: 'C'
  },
  {
    id: '7',
    category: Category.ALLOMALAR,
    text: 'Bobur qaysi hududda imperiya barpo qilgan?',
    options: { A: 'Movarounnahr', B: 'Xuroson', C: 'Hindiston', D: 'Eron' },
    correctAnswer: 'C'
  },
  {
    id: '8',
    category: Category.ALLOMALAR,
    text: '“Boburnoma” asari qaysi xususiyati bilan noyob?',
    options: { A: 'She’riy', B: 'Xayoliy', C: 'Avtobiografik', D: 'Diniy' },
    correctAnswer: 'C'
  },
  {
    id: '9',
    category: Category.ALLOMALAR,
    text: 'Bobur qaysi tilda ijod qilgan?',
    options: { A: 'Arab', B: 'Fors', C: 'Turk (chig‘atoy)', D: 'Lotin' },
    correctAnswer: 'C'
  },
  {
    id: '10',
    category: Category.ALLOMALAR,
    text: 'Amir Temur qaysi sulola vakili?',
    options: { A: 'Shayboniylar', B: 'Temuriylar', C: 'Qoraxoniylar', D: 'Somoniylar' },
    correctAnswer: 'B'
  },
  {
    id: '11',
    category: Category.ALLOMALAR,
    text: 'Navoiy davlat arbobi sifatida qaysi lavozimda ishlagan?',
    options: { A: 'Sadr', B: 'Vazir', C: 'Muhrdor', D: 'Hokim' },
    correctAnswer: 'B'
  },
  {
    id: '12',
    category: Category.ALLOMALAR,
    text: 'Bobur nechta yirik davlatni boshqargan?',
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctAnswer: 'B'
  },
  {
    id: '13',
    category: Category.ALLOMALAR,
    text: 'Amir Temur qaysi shiorni ustuvor deb bilgan?',
    options: { A: 'Kuch — adolatda', B: 'Adolat — kuchda', C: 'Ilm — kuchda', D: 'Boylik — kuchda' },
    correctAnswer: 'A'
  },
  {
    id: '14',
    category: Category.ALLOMALAR,
    text: 'Navoiy qaysi janrda eng ko‘p ijod qilgan?',
    options: { A: 'Drama', B: 'G‘azal', C: 'Roman', D: 'Qissa' },
    correctAnswer: 'B'
  },
  {
    id: '15',
    category: Category.ALLOMALAR,
    text: 'Bobur qaysi hududda dafn etilgan?',
    options: { A: 'Andijon', B: 'Samarqand', C: 'Agra', D: 'Kobul' },
    correctAnswer: 'D'
  },
  {
    id: '16',
    category: Category.ALLOMALAR,
    text: '“Xamsa”dagi birinchi doston?',
    options: { A: 'Layli va Majnun', B: 'Hayrat ul-abror', C: 'Sab’ai sayyor', D: 'Saddi Iskandariy' },
    correctAnswer: 'B'
  },
  {
    id: '17',
    category: Category.ALLOMALAR,
    text: 'Amir Temur ilmga munosabati qaysi fikrda aks etadi?',
    options: { A: 'Ilm zaiflik', B: 'Ilm davlat poydevori', C: 'Ilm faqat ulamolar uchun', D: 'Ilm shart emas' },
    correctAnswer: 'B'
  },
  {
    id: '18',
    category: Category.ALLOMALAR,
    text: 'Bobur qaysi sohada ham bilimli bo‘lgan?',
    options: { A: 'Astronomiya', B: 'Botanika', C: 'Geografiya', D: 'Barchasi' },
    correctAnswer: 'D'
  },
  {
    id: '19',
    category: Category.ALLOMALAR,
    text: 'Navoiy nechta taxallusdan foydalangan?',
    options: { A: '1', B: '2', C: '3', D: '4' },
    correctAnswer: 'B'
  },
  {
    id: '20',
    category: Category.ALLOMALAR,
    text: 'Amir Temur diplomatiyada nimaga urg‘u bergan?',
    options: { A: 'Kuch ishlatish', B: 'Siyosiy ittifoqlar', C: 'Urush', D: 'Yakkalik' },
    correctAnswer: 'B'
  },
  {
    id: '21',
    category: Category.ALLOMALAR,
    text: '“Boburnoma”ni qaysi yoshdan yoza boshlagan?',
    options: { A: '10', B: '12', C: '14', D: '16' },
    correctAnswer: 'C'
  },
  {
    id: '22',
    category: Category.ALLOMALAR,
    text: 'Navoiy qaysi sohada ham homiylik qilgan?',
    options: { A: 'Harbiy', B: 'Savdo', C: 'Ilm va san’at', D: 'Qishloq xo‘jaligi' },
    correctAnswer: 'C'
  },
  {
    id: '23',
    category: Category.ALLOMALAR,
    text: 'Amir Temur saltanati qaysi hududni qamrab olgan?',
    options: { A: 'Faqat O‘rta Osiyo', B: 'Osiyo va Yevropa', C: 'Afrika', D: 'Amerika' },
    correctAnswer: 'B'
  },
  {
    id: '24',
    category: Category.ALLOMALAR,
    text: 'Bobur qaysi shaharni bog‘lar shahri sifatida rivojlantirgan?',
    options: { A: 'Andijon', B: 'Samarqand', C: 'Kobul', D: 'Dehli' },
    correctAnswer: 'C'
  },
  {
    id: '25',
    category: Category.ALLOMALAR,
    text: 'Uch allomani birlashtirgan eng muhim jihat?',
    options: { A: 'Boylik', B: 'Harbiylik', C: 'Ilm va adolat', D: 'Nasl' },
    correctAnswer: 'C'
  }
];
