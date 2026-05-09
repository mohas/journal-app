import { NavLink } from 'react-router-dom';
import {
  PlusIcon,
  BookOpenIcon,
  WindIcon,
  SparklesIcon,
  UserIcon
} from
  'lucide-react';
export function BottomNav() {
  const navItems = [
    {
      to: '/add',
      icon: PlusIcon,
      label: 'جدید',
      isCenter: true
    },
    {
      to: '/journals',
      icon: BookOpenIcon,
      label: 'ژورنال ها'
    },
    {
      to: '/breathing',
      icon: WindIcon,
      label: 'تنفس'
    },
    {
      to: '/meditations',
      icon: SparklesIcon,
      label: 'مراقبه'
    },
    {
      to: '/profile',
      icon: UserIcon,
      label: 'پروفایل'
    }];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-sage/20 safe-area-bottom md:relative md:max-w-md md:mx-auto">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) =>
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-2xl transition-all ${item.isCenter ? isActive ? 'bg-sage text-white scale-110 -mt-4 shadow-lg' : 'bg-sage/80 text-white scale-110 -mt-4 shadow-md' : isActive ? 'text-sage' : 'text-gray-500'}`
            }>

            {() =>
              <>
                <item.icon className={item.isCenter ? 'w-6 h-6' : 'w-5 h-5'} />
                <span
                  className={`text-xs font-medium ${item.isCenter ? 'hidden' : ''}`}>

                  {item.label}
                </span>
              </>
            }
          </NavLink>
        )}
      </div>
    </nav>);

}