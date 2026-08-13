import {
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    tableFeatures,
} from '@tanstack/react-table';

export const manualTableFeaturesConfig = tableFeatures({
    columnVisibilityFeature,
    rowSelectionFeature,
    rowSortingFeature,
    rowPaginationFeature,
});