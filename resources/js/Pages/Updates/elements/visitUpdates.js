import { router } from "@inertiajs/react";

export default function visitUpdates(filters, overrides = {}) {
    const days = filters.processing_days;

    const params = {
        search: filters.search,
        selected_area: filters.area,
        processing_days: Array.isArray(days) && !days.length ? "none" : days,
        min_amount: filters.min_amount,
        max_amount: filters.max_amount,
        sort_by: filters.sort_by,
        sort_order: filters.sort_order,
        per_page: filters.per_page,
        ...overrides,
    };

    const query = Object.fromEntries(
        Object.entries(params).filter(
            ([, value]) => value !== null && value !== undefined && value !== "",
        ),
    );

    router.get("/updates", query, {
        preserveState: true,
        preserveScroll: true,
        replace: true,
    })
}