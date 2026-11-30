import Link from 'next/link';
import { useMemo } from 'react';
import { twMerge } from 'tailwind-merge';

import { If } from './common.container.if';
import { IconProps, Icons } from './common.icon';

export interface BreadcumbsProps {
  className?: string;
  items?: { label: string; icon?: IconProps['iconType']; href?: string }[];
}

export const Breadcumbs = (props: BreadcumbsProps) => {
  const { className, items } = props;
  const classNames = [`breadcrumbs text-sm bg-base-100 px-4 py-2 rounded-md shadow-sm`];

  const itemList = useMemo(() => {
    return items?.map((item, index) => (
      <li key={index} className="flex gap-2">
        <Icons className="opacity-50" iconSize="1.2rem" iconType={item.icon} />
        <If
          condition={!!item.href}
          true={<Link href={item.href || ''}>{item.label}</Link>}
          false={<div>{item.label}</div>}
        />
      </li>
    ));
  }, [items]);

  return (
    <div className={twMerge(...classNames, className)}>
      <ul>{itemList}</ul>
    </div>
  );
};
