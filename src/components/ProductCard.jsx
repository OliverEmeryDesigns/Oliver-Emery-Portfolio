import ProductMedia from './ProductMedia';

export default function ProductCard({
  project,
  isHovered,
  isSelected,
  isDimmed,
  isSelecting,
  onHover,
  onLeave,
  onSelect,
}) {
  const stateClass = [
    'product-card',
    isHovered ? 'is-hovered' : '',
    isSelected ? 'is-selected' : '',
    isDimmed ? 'is-dimmed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={stateClass}>
      <button
        type="button"
        className="product-card__hit"
        aria-pressed={isSelected}
        tabIndex={isSelecting && isDimmed ? -1 : 0}
        aria-label={`${project.number} ${project.category}: ${project.title}`}
        onMouseEnter={() => onHover(project.id)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(project.id)}
        onBlur={onLeave}
        onClick={() => onSelect(project.id)}
      >
        <span className="product-card__outline" aria-hidden="true" />
        <span className="product-card__media-wrap">
          <ProductMedia project={project} />
        </span>
        <span className="stand" aria-hidden="true">
          <span className="stand__shadow" />
          <span className="stand__body" />
          <span className="stand__top" />
          <span className="stand__ring" />
        </span>
      </button>

      <div className="product-card__label" aria-hidden="true">
        <span className="product-card__number">
          {project.number} · {project.category}
        </span>
        <span className="product-card__cat-row">
          <span className="product-card__category">{project.title}</span>
          <span className="product-card__slash">/</span>
        </span>
      </div>
    </article>
  );
}
