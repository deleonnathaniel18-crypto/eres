interface PhotoPlaceholderProps {
  label: string;
  caption: string;
  variant?: 'default' | 'broadsheet';
  tall?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}

export function PhotoPlaceholder({
  label,
  caption,
  variant = 'default',
  tall = false,
  imageSrc,
  imageAlt,
}: PhotoPlaceholderProps) {
  const classes = [
    'photo-frame',
    variant === 'broadsheet' ? 'photo-frame--broadsheet' : '',
    tall ? 'photo-frame--tall' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes} style={{ margin: 0 }}>
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt || caption}
          className="photo-frame__img"
          loading="lazy"
        />
      ) : (
        <div className="photo-frame__box" role="img" aria-label={caption}>
          <span className="photo-frame__label">{label}</span>
          <span className="photo-frame__desc">
            Documentary photo frame — replace with verified campus photograph
          </span>
        </div>
      )}
      <figcaption className="photo-frame__caption">{caption}</figcaption>
    </figure>
  );
}
