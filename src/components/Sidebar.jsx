function Sidebar(props) {
  const categories = ["all", "smartphones", "laptops", "fragrances", "skincare"]

  return (
    <div className="sidebar">
      <h3>Categories</h3>

      {categories.map(function (category) {
        return (
          <div
            className="sidebar-option"
            key={category}
            onClick={function () {
              props.onCategoryClick(category)
            }}
          >
            <input
              type="radio"
              checked={props.selectedCategory === category}
              readOnly
            />
            <span>{category}</span>
          </div>
        )
      })}
    </div>
  )
}

export default Sidebar