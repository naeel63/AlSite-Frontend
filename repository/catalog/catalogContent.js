async function fetchProducts(page = 1, pageSize = 15) {
    const url = `https://localhost:7128/api/Product?page=${page}&pageSize=${pageSize}`;
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка при получении данных:', error.message);
		return [];
    }
}

async function fetchActualDate() {
    const url = 'https://localhost:7128/api/ActualDate'
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка при получении данных:', error.message);
		return [];
    }
}


async function fetchSearchProducts(
    query,
    page = 1,
    pageSize = 15
) {
    const url =
        `https://localhost:7128/api/Product/Search` +
        `?query=${encodeURIComponent(query)}` +
        `&page=${page}` +
        `&pageSize=${pageSize}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Response status: ${response.status}`
            );
        }

        return await response.json();

    } catch (error) {
        console.error(
            "Ошибка при поиске товаров:",
            error.message
        );

        return {
            products: [],
            totalCount: 0,
            page: page,
            pageSize: pageSize
        };
    }
}