import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

const StatisticRangeFilter = () => {
  const params = useSearchParams();
  const pathName = usePathname();
  const route = useRouter();
  const period = params.get("period");

  const handleChangeFilter = (value: string) => {
    const newParams = new URLSearchParams(params);
    newParams.set("period", value);

    route.replace(`${pathName}?${newParams.toString()}`);
  };

  return (
    <ToggleGroup
      type="single"
      value={period ?? "7"}
      onValueChange={handleChangeFilter}
      variant="outline"
      className="*:data-[slot=toggle-group-item]:!px-4 flex"
    >
      <ToggleGroupItem value="90">Last 3 months</ToggleGroupItem>
      <ToggleGroupItem value="30">Last 30 days</ToggleGroupItem>
      <ToggleGroupItem value="7">Last 7 days</ToggleGroupItem>
    </ToggleGroup>
  );
};

export default StatisticRangeFilter;
