function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const categories = [
    { id: "all", name: "All" },
    { id: "28", name: "Action" },
    { id: "35", name: "Comedy" },
    { id: "18", name: "Drama" },
    { id: "27", name: "Horror" },
    { id: "10749", name: "Romance" },
    { id: "878", name: "Sci-Fi" },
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