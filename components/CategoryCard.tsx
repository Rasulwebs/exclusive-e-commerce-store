
import React from 'react';
import { Smartphone, Monitor, Watch, Camera, Headphones, Gamepad } from 'lucide-react';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  isActive?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, isActive }) => {
  const IconMap: Record<string, any> = {
    Smartphone, Monitor, Watch, Camera, Headphones, Gamepad
  };
  const Icon = IconMap[category.icon] || Monitor;

  return (
    <div className={`
      border rounded flex flex-col items-center justify-center gap-4 h-36 w-full cursor-pointer transition-all duration-300
      ${isActive 
        ? 'bg-[#DB4444] text-white border-[#DB4444]' 
        : 'hover:bg-[#DB4444] hover:text-white border-zinc-200 dark:border-zinc-800 dark:text-zinc-400 hover:border-[#DB4444]'
      }
    `}>
      <Icon className="w-10 h-10" />
      <span className="font-medium text-sm">{category.name}</span>
    </div>
  );
};

export default CategoryCard;
