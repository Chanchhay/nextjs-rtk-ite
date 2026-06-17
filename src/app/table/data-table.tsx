"use client";

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    PaginationState,
    SortingState,
    useReactTable,
} from "@tanstack/react-table";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React from "react";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    getRowHref?: (row: TData) => string;
    filters?: React.ReactNode;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    getRowHref,
    filters,
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [pagination, setPagination] = React.useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });
    const router = useRouter();

    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        getSortedRowModel: getSortedRowModel(),
        state: {
            sorting,
            pagination,
        },
    });

    React.useEffect(() => {
        setPagination((currentPagination) => ({
            ...currentPagination,
            pageIndex: 0,
        }));
    }, [data]);

    const pageCount = table.getPageCount();
    const currentPage = table.getState().pagination.pageIndex + 1;

    return (
        <div>
            <div className="overflow-hidden rounded-md border">
                {filters}
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef
                                                          .header,
                                                      header.getContext(),
                                                  )}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    role={getRowHref ? "link" : undefined}
                                    tabIndex={getRowHref ? 0 : undefined}
                                    className={
                                        getRowHref
                                            ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            : undefined
                                    }
                                    onClick={() => {
                                        const href = getRowHref?.(row.original);

                                        if (href) {
                                            router.push(href);
                                        }
                                    }}
                                    onKeyDown={(event) => {
                                        if (
                                            !getRowHref ||
                                            (event.key !== "Enter" &&
                                                event.key !== " ")
                                        ) {
                                            return;
                                        }

                                        event.preventDefault();
                                        router.push(getRowHref(row.original));
                                    }}
                                    data-state={
                                        row.getIsSelected() && "selected"
                                    }
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex items-center gap-2 text-sm">
                    <span>Rows per page</span>
                    <select
                        value={table.getState().pagination.pageSize}
                        onChange={(event) =>
                            table.setPageSize(Number(event.target.value))
                        }
                        className="h-9 rounded-md border bg-background px-2 text-sm"
                    >
                        {[5, 10, 20, 50].map((pageSize) => (
                            <option key={pageSize} value={pageSize}>
                                {pageSize}
                            </option>
                        ))}
                    </select>
                </label>
                <div className="flex flex-wrap items-center justify-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    {Array.from({ length: pageCount }, (_, index) => (
                        <Button
                            key={index}
                            variant={
                                index === table.getState().pagination.pageIndex
                                    ? "default"
                                    : "outline"
                            }
                            size="sm"
                            onClick={() => table.setPageIndex(index)}
                        >
                            {index + 1}
                        </Button>
                    ))}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                    Page {pageCount ? currentPage : 0} of {pageCount}
                </p>
            </div>
        </div>
    );
}
