import styles from "./Productfilter.module.css";

const Productfilters = ({ setFilter, selectedFilter }) => {
    const filters = [
        { label: "All", value: "all" },
        { label: "Men's Clothing", value: "men's clothing" },
        { label: "Women's Clothing", value: "women's clothing" },
        { label: "Electronics", value: "electronics" },
        { label: "Jewelery", value: "jewelery" },
    ];

    return (
        <div className={styles['product-filter']}>
            <span>Filter by:</span>
            {filters.map((filter) => (
                <Filteritem
                    key={filter.value}
                    label={filter.label}
                    value={filter.value}
                    selectedFilter={selectedFilter}
                    onFilter={setFilter}
                />
            ))}
        </div>
    );
};

const Filteritem = ({ label, selectedFilter, value, onFilter }) => {
    return (
        <button
            type="button"
            className={
                selectedFilter === value
                    ? "filter-button active"
                    : "filter-button"
            }
            onClick={() => onFilter(value)}
        >
            {label}
        </button>
    );
};

export default Productfilters;