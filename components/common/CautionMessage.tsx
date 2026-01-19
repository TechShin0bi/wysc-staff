import React, { useMemo } from 'react';
import { AlertTriangle, AlertCircle, Info, CheckCircle2, X } from 'lucide-react';
import styles from './CautionMessage.module.scss';
import classNames from 'classnames';

type Variant = 'error' | 'warning' | 'info' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface CautionMessageProps {
  /** The message content to display */
  message: React.ReactNode;
  /** The variant of the message */
  variant?: Variant;
  /** The size of the message */
  size?: Size;
  /** Additional class name for the root element */
  className?: string;
  /** Callback when the message is dismissed */
  onDismiss?: () => void;
  /** Custom icon to display */
  icon?: React.ReactNode;
  /** Whether the message is interactive (clickable) */
  interactive?: boolean;
  /** Callback when the message is clicked (only when interactive is true) */
  onClick?: () => void;
}

const getDefaultIcon = (variant: Variant) => {
  const iconProps = { className: styles.icon };
  
  switch (variant) {
    case 'error':
      return <AlertCircle {...iconProps} />;
    case 'warning':
      return <AlertTriangle {...iconProps} />;
    case 'success':
      return <CheckCircle2 {...iconProps} />;
    case 'info':
    default:
      return <Info {...iconProps} />;
  }
};

const CautionMessage: React.FC<CautionMessageProps> = ({
  message,
  variant = 'info',
  size = 'md',
  className = '',
  interactive = false,
  onDismiss,
  icon,
  onClick,
}) => {
  const iconContent = useMemo(() => {
    if (icon) return icon;
    return getDefaultIcon(variant);
  }, [icon, variant]);

  if (!message) return null;

  const handleClick = () => {
    if (interactive && onClick) {
      onClick();
    }
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDismiss?.();
  };

  const messageClasses = classNames(
    styles.cautionMessage,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    {
      [styles.interactive]: interactive,
    },
    className
  );

  return (
    <div
      className={messageClasses}
      role="alert"
      onClick={handleClick}
    >
      <div className={styles.iconWrapper}>
        {iconContent}
      </div>
      <div className={styles.messageContent}>
        {message}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={handleDismiss}
          className={styles.dismissButton}
          aria-label="Dismiss"
        >
          <X className={styles.dismissIcon} />
        </button>
      )}
    </div>
  );
};

export { CautionMessage };
export type { CautionMessageProps, Variant as CautionMessageVariant, Size as CautionMessageSize };
