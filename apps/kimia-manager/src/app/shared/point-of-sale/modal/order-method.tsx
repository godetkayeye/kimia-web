import cn from "@core/utils/class-names.ts";
import {IconType} from "react-icons";
import React from "react";
import {
  Text,
} from "rizzui";

export type MethodType = {
  key: string;
  icon: IconType;
  name: string;
  iconWrapperFill: string;
}

type OrderMethodProps = {
  method: MethodType;
  className?: string;
  selected: boolean;
  setMethod: any;
}


export default function OrderMethod(
  {
    className,
    method,
    selected,
    setMethod
  }: OrderMethodProps) {

  const Icon = method.icon;

  return (
    <div
      className={cn(
        'flex gap-2 items-center w-[160px] rounded-xl px-3 py-3 hover:bg-gray-200/50',
        className!
      )}
      onClick={() => setMethod(method)}
    >
      <div
        style={{backgroundColor: method.iconWrapperFill}}
        className={cn(
          'rounded-xl px-3 py-3 text-gray-0 dark:text-gray-900'
        )}
      >
        <Icon className="h-[20px] w-[20px]"/>
      </div>
      <Text as={"b"} className="text-center block">
        {method.name}
      </Text>
    </div>
  )
}