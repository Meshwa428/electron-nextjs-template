import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface DatePickerProps {
  date?: Date
  setDate: (date?: Date) => void
  className?: string
}

export function DatePicker({ date, setDate, className }: DatePickerProps) {
  // Convert Date object to YYYY-MM-DD string for the input value
  // We manually construct the string to ensure we use the Local Time, not UTC
  const dateString = date 
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    : '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value) {
      // Create date at midnight local time
      setDate(new Date(value));
    } else {
      setDate(undefined);
    }
  };

  return (
    <Input
      type="date"
      value={dateString}
      onChange={handleChange}
      className={cn("justify-start text-left font-normal", className)}
    />
  )
}