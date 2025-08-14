'use client';

import { useState, useEffect } from 'react';
import { SortKey } from '../hooks/useProducts';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    SelectChangeEvent
} from '@mui/material';

// Styles
const styles = {
    formControl: {
        minWidth: 200
    },
    select: {
        bgcolor: 'white',
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'grey.300'
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'grey.400'
        }
    }
};

interface SortDropdownProps {
    onSort: (sortKey: SortKey, reverse: boolean) => void;
    currentSort?: { sortKey: SortKey; reverse: boolean }; // Add current sort prop
}

interface SortOption {
    label: string;
    sortKey: SortKey;
    reverse: boolean;
    value: string;
}

const sortOptions: SortOption[] = [
    { label: 'Price: Low to High', sortKey: 'price', reverse: false, value: 'price-asc' },
    { label: 'Price: High to Low', sortKey: 'price', reverse: true, value: 'price-desc' },
];

export default function SortDropdown({ onSort, currentSort }: SortDropdownProps) {
    const getCurrentValue = () => {
        if (!currentSort) return 'price-asc';
        
        const option = sortOptions.find(opt => 
            opt.sortKey === currentSort.sortKey && opt.reverse === currentSort.reverse
        );
        return option ? option.value : 'price-asc';
    };

    const [selectedValue, setSelectedValue] = useState(getCurrentValue());

    useEffect(() => {
        const newValue = getCurrentValue();
        if (newValue !== selectedValue) {
            setSelectedValue(newValue);
        }
    }, [currentSort, selectedValue]);

    const handleSortChange = (event: SelectChangeEvent) => {
        const value = event.target.value;
        setSelectedValue(value);

        const option = sortOptions.find(opt => opt.value === value);
        if (option) {
            onSort(option.sortKey, option.reverse);
        }
    };

    return (
        <FormControl variant="outlined" size="small" sx={styles.formControl}>
            <InputLabel id="sort-select-label">Sort By</InputLabel>
            <Select
                labelId="sort-select-label"
                id="sort-select"
                value={selectedValue}
                onChange={handleSortChange}
                label="Sort By"
                sx={styles.select}
            >
                {sortOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
