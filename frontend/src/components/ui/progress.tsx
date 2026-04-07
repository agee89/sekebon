import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
    value: number;
    max?: number;
    showLabel?: boolean;
}

const Progress = forwardRef<HTMLDivElement, ProgressProps>(
    ({ className, value, max = 100, showLabel = false, ...props }, ref) => {
        const percentage = Math.min(100, Math.max(0, (value / max) * 100));

        return (
            <div
                ref={ref}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={max}
                aria-valuenow={value}
                className={cn("relative", className)}
                {...props}
            >
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface)]">
                    <div
                        className="h-full bg-[var(--color-primary)] transition-all duration-300 ease-out"
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                {showLabel && (
                    <div className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        {value} / {max}
                    </div>
                )}
            </div>
        );
    }
);
Progress.displayName = "Progress";

export { Progress };
