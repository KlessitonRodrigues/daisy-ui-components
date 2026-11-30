interface BadgeProps {
  content: string | number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
  children?: React.ReactNode;
}

export const Badge = (props: BadgeProps) => {
  const { content, size = 'xs', color = 'primary', children } = props;

  if (!content) return <>{children}</>;

  return (
    <div className="indicator">
      <span className={`indicator-item badge badge- badge-${color}`}>{content}</span>
      {children && <div className="badge-children">{children}</div>}
    </div>
  );
};

/* tailwind include
   badge-primary badge-secondary badge-accent badge-info badge-success badge-warning badge-error
   badge-xs badge-sm badge-md badge-lg
*/
