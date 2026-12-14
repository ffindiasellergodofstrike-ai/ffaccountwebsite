import type { ComponentPropsWithoutRef } from 'react';

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'> & {
  href: string;
  onNavigate?: () => void;
};

export function StoreLink({ href, onNavigate, ...props }: Props) {
  return (
    <a {...props} href={href} onClick={event => {
      if (!onNavigate || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate();
    }} />
  );
}
