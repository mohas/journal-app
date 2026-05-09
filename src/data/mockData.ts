import { MoodLevel } from '../utils/mood';

export interface JournalEntry {
  id: string;
  date: string;
  time: string;
  text: string;
  mood: MoodLevel;
  reviewStatus: 'pending' | 'reviewed' | 'has-comments';
  doctorComment?: {
    text: string;
    doctorName: string;
    doctorAvatar: string;
    timestamp: string;
  };
}

export interface BreathingExercise {
  id: string;
  name: string;
  duration: string;
  description: string;
  pattern: {
    inhale: number;
    hold1?: number;
    exhale: number;
    hold2?: number;
  };
}

export interface Meditation {
  id: string;
  name: string;
  duration: string;
  description: string;
  imageUrl: string;
}

export const MOCK_JOURNALS: JournalEntry[] = [
  {
    id: '1',
    date: '2026-05-08',
    time: '09:30',
    text: 'روزم را با پیاده‌روی صبحگاهی شروع کردم. هوا عالی بود و احساس پرانرژی بودن داشتم. مشتاقانه منتظر انجام پروژه‌هایم امروز هستم.',
    mood: 5,
    reviewStatus: 'has-comments',
    doctorComment: {
      text: "چه عالی که روزت را با فعالیت بدنی شروع می‌کنی! پیاده‌روی صبحگاهی برای سلامت روان و جسم فوق‌العاده است. این روتین مثبت را ادامه بده.",
      doctorName: 'دکتر سارا چن',
      doctorAvatar:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
      timestamp: '2026-05-08 14:20'
    }
  },
  {
    id: '2',
    date: '2026-05-07',
    time: '20:15',
    text: 'روز کاری پرچالشی داشتم. با ضرب‌الاجل‌ها تحت فشار بودم اما موفق شدم بیشتر کارها را تمام کنم. باید روی مدیریت استرس کار کنم.',
    mood: 2,
    reviewStatus: 'reviewed'
  },
  {
    id: '3',
    date: '2026-05-07',
    time: '08:00',
    text: 'با حسی خنثی از خواب بیدار شدم. قهوه کمک کرد. امروز قصد دارم فضای کارم را مرتب کنم.',
    mood: 3,
    reviewStatus: 'has-comments',
    doctorComment: {
      text: "متوجه شدم گفتی احساس خنثی داشتی. کیفیت خوابت چطور بوده؟ پیگیری الگوهای خوابت را در نظر بگیر تا ببینی آیا با روحیه صبحگاهی‌ات ارتباطی دارد یا نه.",
      doctorName: 'دکتر سارا چن',
      doctorAvatar:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
      timestamp: '2026-05-07 16:45'
    }
  },
  {
    id: '4',
    date: '2026-05-06',
    time: '18:30',
    text: 'امروز جلسه درمانی عالی‌ای داشتم. چند راهکار جدید برای مقابله با اضطراب یاد گرفتم. نسبت به عملی کردنشان امیدوارم.',
    mood: 4,
    reviewStatus: 'reviewed'
  },
  {
    id: '5',
    date: '2026-05-06',
    time: '07:45',
    text: 'امروز صبح برای بیرون آمدن از رختخواب مشکل داشتم. احساس کمبود انرژی و بی‌انگیزگی می‌کنم.',
    mood: 1,
    reviewStatus: 'pending'
  },
  {
    id: '6',
    date: '2026-05-05',
    time: '21:00',
    text: 'وقت باکیفیتی را با خانواده گذراندم. با هم شام خوردیم و بازی‌های رومیزی انجام دادیم. لحظات ساده‌ای مثل این مرا خوشحال می‌کند.',
    mood: 5,
    reviewStatus: 'reviewed'
  },
  {
    id: '7',
    date: '2026-05-05',
    time: '12:30',
    text: 'مدیتیشن زمان استراحت ناهار به تمرکز حواسم کمک کرد. کار شلوغ اما قابل مدیریت است.',
    mood: 4,
    reviewStatus: 'pending'
  },
  {
    id: '8',
    date: '2026-05-04',
    time: '16:00',
    text: 'برای ارائه پیش رو مضطربم. تمرینات تنفسی انجام دادم که کمی کمک کرد.',
    mood: 2,
    reviewStatus: 'has-comments',
    doctorComment: {
      text: "خوشحالم که از تمرینات تنفسی برای مدیریت اضطراب استفاده می‌کنی. این یک مکانیسم مقابله‌ای سالم است. یادت باشد، طبیعی است که قبل از ارائه عصبی شوی. با تصدیق و پرداختن به این احساسات، داری عالی عمل می‌کنی.",
      doctorName: 'دکتر سارا چن',
      doctorAvatar:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
      timestamp: '2026-05-05 09:15'
    }
  }
];


export const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    id: '1',
    name: 'تنفس جعبه‌ای',
    duration: '۵ دقیقه',
    description: 'تنفس با بخش‌های مساوی برای آرامش و تمرکز',
    pattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 }
  },
  {
    id: '2',
    name: 'آرامش ۴-۷-۸',
    duration: '۳ دقیقه',
    description: 'آرام‌بخش طبیعی برای سیستم عصبی',
    pattern: { inhale: 4, hold1: 7, exhale: 8 }
  },
  {
    id: '3',
    name: 'تنفس عمیق شکمی',
    duration: '۴ دقیقه',
    description: 'تنفس دیافراگمی برای ریلکسیشن',
    pattern: { inhale: 5, exhale: 5 }
  },
  {
    id: '4',
    name: 'تنفس انرژی‌بخش',
    duration: '۲ دقیقه',
    description: 'تنفس سریع برای افزایش انرژی',
    pattern: { inhale: 2, exhale: 2 }
  },
  {
    id: '5',
    name: 'تنفس هماهنگ',
    duration: '۶ دقیقه',
    description: 'سیستم عصبی خودمختار خود را متعادل کنید',
    pattern: { inhale: 6, exhale: 6 }
  }
];


export const MEDITATIONS: Meditation[] = [
  {
    id: '1',
    name: 'اسکن بدن',
    duration: '۱۵ دقیقه',
    description: 'آرام‌سازی پیش‌رونده از طریق آگاهی بدنی',
    imageUrl:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    name: 'مهربانی عاشقانه',
    duration: '۱۰ دقیقه',
    description: 'شفقت را برای خود و دیگران پرورش دهید',
    imageUrl:
      'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=300&fit=crop'
  },
  {
    id: '3',
    name: 'آمادگی برای خواب',
    duration: '۲۰ دقیقه',
    description: 'مدیتیشن ملایم برای آماده شدن برای خوابی آرام',
    imageUrl:
      'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=400&h=300&fit=crop'
  },
  {
    id: '4',
    name: 'شفافیت صبحگاهی',
    duration: '۸ دقیقه',
    description: 'روز خود را با نیت و تمرکز شروع کنید',
    imageUrl:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=400&h=300&fit=crop'
  },
  {
    id: '5',
    name: 'مدیتیشن پیاده‌روی',
    duration: '۱۲ دقیقه',
    description: 'حرکت آگاهانه و حضور در لحظه حال',
    imageUrl:
      'https://images.unsplash.com/photo-1445384763658-0400939829cd?w=400&h=300&fit=crop'
  }
];


export const DOCTOR_INFO = {
  name: 'دکتر سارا چن',
  specialty: 'روانشناس بالینی',
  avatar:
    'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop',
  bio: 'متخصص درمان شناختی-رفتاری و مداخلات مبتنی بر ذهن‌آگاهی'
};