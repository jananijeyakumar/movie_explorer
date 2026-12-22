
function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const categories = [
    { id: "all", name: "All" },
    { id: "Action", name: "Action" },
    { id: "Comedy", name: "Comedy" },
    { id: "Drama", name: "Drama" },
    { id: "Horror", name: "Horror" },
    { id: "Romance", name: "Romance" },
    { id: "Sci-Fi", name: "Sci-Fi" },
  ];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category.id}
          className={
            selectedCategory === category.id
              ? "category-button active"
              : "category-button"
          }
          onClick={() => onCategoryChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
