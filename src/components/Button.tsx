import React, { ReactNode, MouseEventHandler } from 'react';

interface ButtonProps {
  children: ReactNode;
  type?: 'primary' | 'secondary' | 'tertiary' | 'nv';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  loading?: boolean;
  muted?: boolean;
  noRadius?: boolean;
  subClass?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = 'primary',
  disabled = false,
  onClick,
  loading = false,
  muted = false,
  noRadius = false,
  subClass,
}) => {
  // .button (including max-lg breakpoint for <= 1023px)
  const baseButton = !subClass
    ? 'w-full cursor-pointer rounded-[30px] border-none py-4 font-["Lato"] text-[16px] font-semibold not-italic leading-[24px] max-lg:py-2 max-lg:text-[14px] max-lg:leading-[23px]'
    : '';

  const primaryButton =
    'mx-auto flex h-[43px] w-fit min-w-[135px] max-w-full cursor-pointer items-center justify-center gap-2 rounded-pill px-6 py-3 text-base font-medium leading-[1.1875] transition-colors enabled:not-data-muted:hover:bg-aiesec-blue/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aiesec-blue-dark disabled:cursor-not-allowed disabled:bg-aiesec-neutral-200 disabled:text-aiesec-neutral-700 data-muted:bg-aiesec-neutral-200 data-muted:text-aiesec-neutral-700 lg:h-17 lg:min-w-[191px] lg:px-8 lg:py-4 lg:text-adaptive-24 lg:leading-[1.5] lg:tracking-[-0.01em]';

  // .nv (including max-lg breakpoint for <= 1023px and disabled state)
  const nvStyles =
    'flex w-full cursor-pointer items-center justify-center gap-[13px] whitespace-nowrap rounded-[32px] border-none bg-[#00c16e] px-16 py-4 font-["Raleway"] text-[20px] font-normal leading-[32px] text-white transition-all duration-200 ease-in-out disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[#b9b9b9] max-lg:px-0 max-lg:py-2 max-lg:text-[14px] max-lg:leading-[23px]';

  // Variant mapping
  const variantStyles = {
    primary: 'bg-aiesec-blue text-white',
    secondary: 'bg-white text-[#037ef3]',
    tertiary: '',
    nv: nvStyles,
  }[type];

  // Handles subClass="nv" or subClass="secondaryNv"
  const subClassStyles =
    subClass === 'nv'
      ? nvStyles
      : subClass === 'secondaryNv'
      ? `${nvStyles} border border-solid border-[#08841b] bg-white text-[#08841b]`
      : '';

  // Overrides border-radius when noRadius is true
  const radiusOverride = noRadius ? '!rounded-none' : '';

  return (
    <button
      className={`${type === 'primary' && !subClass ? primaryButton : baseButton} ${variantStyles} ${subClassStyles} ${radiusOverride}`.trim()}
      onClick={onClick}
      disabled={loading || disabled}
      data-muted={muted || undefined}
    >
      {loading ? (
        <span
          className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-current border-r-transparent align-middle"
          aria-label="Loading"
        />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
