import { cn } from "@/lib/utils";
import {
  Settings,
  Cloud,
  DollarSign,
  Zap,
  Heart,
  HelpCircle,
  ArrowLeftRight,
  Terminal,
} from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FeaturesSectionWithHoverEffectsProps {
  features?: Feature[];
}

export function FeaturesSectionWithHoverEffects({
  features,
}: FeaturesSectionWithHoverEffectsProps) {
  const defaultFeatures = [
    {
      title: "سهولة الاستخدام",
      description: "واجهة بسيطة وسهلة الاستخدام، لا تحتاج خبرة تقنية",
      icon: <Zap className="h-8 w-8" />,
    },
    {
      title: "آمن وموثوق",
      description: "حماية كاملة لبيانات عملائك مع أعلى معايير الأمان",
      icon: <Cloud className="h-8 w-8" />,
    },
    {
      title: "أسعار تنافسية",
      description: "أسعارنا هي الأفضل في السوق. بدون قيود أو بطاقات ائتمانية",
      icon: <DollarSign className="h-8 w-8" />,
    },
    {
      title: "ضمان 100% للعمل",
      description: "لا يمكن إيقاف خدمتنا من قبل أي شخص",
      icon: <Settings className="h-8 w-8" />,
    },
    {
      title: "بنية متعددة المستأجرين",
      description: "يمكنك ببساطة مشاركة كلمات المرور بدلاً من شراء مقاعد جديدة",
      icon: <ArrowLeftRight className="h-8 w-8" />,
    },
    {
      title: "دعم العملاء 24/7",
      description: "نحن متاحون 100% من الوقت. على الأقل وكلاءنا الذكيون",
      icon: <HelpCircle className="h-8 w-8" />,
    },
    {
      title: "ضمان استرداد الأموال",
      description: "إذا لم يعجبك ولاء، سنقنعك بأن نحبنا",
      icon: <Heart className="h-8 w-8" />,
    },
    {
      title: "وكل شيء آخر",
      description: "نوفر لك كل ما تحتاجه لإدارة برنامج الولاء الخاص بك",
      icon: <Terminal className="h-8 w-8" />,
    },
  ];

  const featuresToUse = features || defaultFeatures;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
      {featuresToUse.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} className="feature-card" />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
  className,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-gray-200",
        (index === 0 || index === 4) && "lg:border-l border-gray-200",
        index < 4 && "lg:border-b border-gray-200",
        className
      )}
    >
      {index < 4 && (
        <div className={cn(
          "opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t to-transparent pointer-events-none",
          index % 2 === 0 ? "from-blue-400/10" : "from-blue-400/10"
        )} />
      )}
      {index >= 4 && (
        <div className={cn(
          "opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b to-transparent pointer-events-none",
          index % 2 === 0 ? "from-blue-400/10" : "from-blue-400/10"
        )} />
      )}

      <div className={cn(
        "mb-4 relative z-10 px-10 transition-colors duration-200",
        index % 2 === 0 
          ? "text-blue-500 group-hover/feature:text-blue-600" 
          : "text-blue-500 group-hover/feature:text-blue-600"
      )}>
        {icon}
      </div>

      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className={cn(
          "absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-gray-200 transition-all duration-200 origin-center",
          index % 2 === 0 
            ? "group-hover/feature:bg-blue-400" 
            : "group-hover/feature:bg-blue-400"
        )} />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-gray-900">
          {title}
        </span>
      </div>

      <p className="text-sm text-gray-600 max-w-xs relative z-10 px-10 group-hover/feature:text-gray-700 transition-colors duration-200">
        {description}
      </p>
    </div>
  );
};

