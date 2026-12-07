"use client";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { WorkingPermitResponse } from "@repo/shared";
import DataTable from "@/components/common/Datatable/Datatable";
import { TableColumn } from "@/components/common/Table";
import WorkingPermitStatusBadge from "@/modules/workingPermit/components/ui/workingPermitStatusBadge";
import { useGetWorkingPermit, useWorkerList } from "@/modules/workingPermit/hooks/useWorkingPermit";
import {  CalendarDays,  X } from "lucide-react";
import TableRowActions from "@/components/common/TableAction/DropdownAction";
import Modal from "@/components/common/ModalHeader";
import ViewWorkingPermit from "@/modules/workingPermit/components/modal/ViewWorkingPermit";
import { formatDate } from "@/utils/format-date";


export default function ViewAllPermit(){
    const [userPage, setUserPage] = useState(1);
    const [userLimit] = useState(10);
    const [userSearch, setUserSearch] = useState("");
    const debouncedSearch = useDebounce(userSearch, 500);
    const [selectedWorkerId, setSelectedWorkerId] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedPermit, setSelectedPermit] = useState<WorkingPermitResponse | null>(null);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [showDateFilter, setShowDateFilter] = useState(false);
    const [editingPermit, setEditingPermit] = useState<WorkingPermitResponse | null>(null);

        const {
          data: workers = [],
          isLoading: isWorkersLoading,
        } = useWorkerList();


  const {
      data: wp_list,
      isPending,
      isFetching,
    } = useGetWorkingPermit({
      page: userPage,
      limit: userLimit,
      search: debouncedSearch,
      requestToId: selectedWorkerId ?? undefined,
      date: selectedDate || undefined,
    });

    const workingPermits: WorkingPermitResponse[] =  wp_list?.data ?? [];

    const totalRecords = wp_list?.pagination?.total ?? 0;

    const columns: TableColumn<WorkingPermitResponse>[] = [
        {
          key: "referenceNumber",
          header: "Reference Number",
          render: (row) => (
            <span className="font-semibold text-[#26342F]">
              {row.referenceNumber}
            </span>
          ),
        },
        {
          key: "date",
          header: "Date",
          render: (row) => (
            <span className="font-semibold text-[#26342F] inline-block whitespace-nowrap capitalize">
              {formatDate(row.date)}
            </span>
          ),
        },
        
         {
          key: "requestTo",
          header: "Request To",
          render: (row) => (
            <span className="font-medium text-[#26342F]">
              {(row.requestTo)}
            </span>
          ),
        },
        {
          key: "requestedBy",
          header: "Requested by",
          render: (row) => (
            <span className="font-medium text-[#26342F]">
              {(row.requestedBy)}
            </span>
          ),
        },
        {
          key: "branchDepartment",
          header: "Branch",
          render: (row) => (
            <span className="capitalize">
              {row.branchDepartment.entityName}
            </span>
          ),
        },
        {
          key: "requestLevel",
          header: "Level",
          render: (row) => (
            <span className="inline-block whitespace-nowrap capitalize">
              {row.requestLevel.replaceAll("_", " ")}
            </span>
          ),
        },
         {
          key: "fromDepartment",
          header: "From",
          render: (row) => (
            <span className="capitalize">
              {row.fromDepartment.entityName}
            </span>
          ),
        },
          
        {
          key: "CheckedStatus",
          header: "Checked Status",
          render: (row) => (
               <WorkingPermitStatusBadge
                  status={
                    row.approvals.find(
                      (stage) => stage.role === "CHECKER"
                    )?.status ?? "PENDING"
                  }
                />
          ),
        },
     {
              key: "firstApproverStatus",
              header: "Approver 1",
              render: (row) => {
                if (row.requestLevel === "LEVEL_1") {
                  return (
                    <span
                      title="First approval is not required for Level 1"
                      className="inline-flex h-7 w-23 items-center justify-center rounded-full border border-slate-400 bg-slate-100 text-[11px] font-semibold text-slate-500"
                    >
                      N/A
                    </span>
                  );
                }

                return (
                  <WorkingPermitStatusBadge
                    status={
                      row.approvals.find(
                        (stage) => stage.role === "FIRST_APPROVER"
                      )?.status ?? "PENDING"
                    }
                  />
                );
              },
            },
       {
        key: "finalApproverStatus",
        header: "Approver 2",
        render: (row) => (
             <WorkingPermitStatusBadge
              status={
                row.approvals.find(
                  (stage) => stage.role === "FINAL_APPROVER"
                )?.status ?? "PENDING"
              }
            />
          ),
      },
      {
          key: "status",
          header: "Status",
          render: (row) => (
            <WorkingPermitStatusBadge status={row.status} />
          ),
        },

            {
          key: "actions",
          header: "Actions",

          render: (row) => {


            return (
              <TableRowActions<WorkingPermitResponse>
                item={row}
                viewLabel="View Request"
                onView={(permit) => {
                  setSelectedPermit(permit);
                  setIsModalOpen2(true);
                }}
                editLabel="Edit Request"
                onEdit={
                  row.canEdit
                    ? (permit) => setEditingPermit(permit)
                    : undefined
                }
            
              />
            );
          },
        }


 

                      
     
      ];
    



      const handleWorkerFilter = (workerId: number) => {
        setSelectedWorkerId((previous) =>
          previous === workerId ? null : workerId
        );

        setUserPage(1);
      };

      const handleDateChange = (value: string) => {
        setSelectedDate(value);
        setUserPage(1);
      };

      const clearFilters = () => {
        setSelectedWorkerId(null);
        setSelectedDate("");
        setShowDateFilter(false);
        setUserPage(1);
      };

      const hasActiveFilters =
        selectedWorkerId !== null || selectedDate !== "";



    return(
        <div className="p-4">






    {/* WORKING PERMIT FILTERS */}
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {isWorkersLoading ? (
            <span className="px-3 py-2 text-xs text-slate-400">
              Loading departments...
            </span>
          ) : (
            workers.map((worker) => {
              const isActive = selectedWorkerId === worker.id;

              return (
                <button
                  key={worker.id}
                  type="button"
                  onClick={() => handleWorkerFilter(worker.id)}
                  aria-pressed={isActive}
                  className={`inline-flex h-10 items-center justify-center
                    rounded-lg border px-4 text-xs font-semibold
                    transition-all duration-200
                    ${
                      isActive
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    }`}>
                  {worker.workerName}
                </button>
              );
            })
          )}

          {/* Date filter button */}
          <button
            type="button"
            onClick={() =>
              setShowDateFilter((previous) => !previous)
            }
            aria-expanded={showDateFilter}
            className={`inline-flex h-10 items-center gap-2
              rounded-lg border px-4 text-xs font-semibold
              transition-all duration-200
              ${
                selectedDate
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50"
              }`}
          >
            <CalendarDays size={15} />
            Date
          </button>

          {/* Clear all filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-10 items-center gap-1.5
                rounded-lg px-3 text-xs font-medium
                text-slate-500 hover:bg-slate-100 hover:text-red-600"
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>

        <p className="text-xs text-slate-500">
          {hasActiveFilters ? "Filtered results" : "Showing all permits"}
        </p>
      </div>

      {/* Expandable date picker */}
      {showDateFilter && (
        <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-slate-100 pt-4">
          <div className="space-y-1.5">
            <label
              htmlFor="working-permit-date-filter"
              className="block text-xs font-medium text-slate-600"
            >
              Request date
            </label>

            <input
              id="working-permit-date-filter"
              type="date"
              value={selectedDate}
              onChange={(event) =>
                handleDateChange(event.target.value)
              }
              className="h-10 rounded-lg border border-slate-200
                bg-white px-3 text-sm text-slate-700 outline-none
                focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {selectedDate && (
            <button
              type="button"
              onClick={() => handleDateChange("")}
              className="h-10 rounded-lg border border-slate-200
                px-3 text-xs font-medium text-slate-600
                hover:bg-slate-50"
            >
              Clear date
            </button>
          )}
        </div>
      )}
    </div>


                  <div className="py-4">
                    <DataTable<WorkingPermitResponse>
                      title="Working Permit List"
                      description="Manage and monitor working permit."
                      columns={columns}
                      data={workingPermits}
                      getRowId={(row) => row.id}
                      manualPagination
                      page={userPage}
                      pageSize={userLimit}
                      totalRows={totalRecords}
                      onPageChange={setUserPage}
                      searchPlaceholder="Search working permit..."
                      searchValue={userSearch}
                      onSearchChange={(value) => {
                        setUserSearch(value);
                        setUserPage(1);
                      }}
                      isLoading={isPending || isFetching}
                    />
                  </div>



                        <Modal
                          isOpen={isModalOpen2 && selectedPermit !== null}
                          onClose={() => {
                            setIsModalOpen2(false);
                            setSelectedPermit(null);
                          }}
                          title="Working Permit Details"
                          size="xl"
                        >
                          {selectedPermit && (
                            <ViewWorkingPermit
                              permit={selectedPermit}
                              onCancel={() => {
                                setIsModalOpen2(false);
                                setSelectedPermit(null);
                              }}
                              //canApprove={selectedPermit.canApproveChecker}
                            />
                          )}
                        </Modal>
            

        </div>
    );

}
