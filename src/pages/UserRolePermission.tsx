import { AgGridReact } from "ag-grid-react";
import {SelectEditorModule} from "ag-grid-community";
import { useEffect, useMemo, useRef, useState } from "react";
import { userRolePermissionData } from "../Data/Datastore";
import MultiSelectDropdown from "../Components/MultipleDropDown";

const roles = [
  { label: "Master Admin", value: 1 },
  { label: "Security Admin", value: 8 },
  { label: "Manager", value: 62 },
  { label: "Loan officer", value: 22 },
];

const Status=["Active","Pending","InActive"]

export default function UserRolePermissions() {
  const gridRef = useRef<AgGridReact>(null);

  const [userData, setUserData] = useState(userRolePermissionData);

  const colDef = useMemo(
    () => [
      {
        field: "userF",
        headerName: "First Name",
      },
      {
        field:"userL",
        headerName:"Last Name",
      },
      {
        field:"email",
        headerName:"Email",
      },
      {
        field:"status",
        headerName:"Status",
        cellRenderer: Dropdown,
        cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: Status,
      },
      },
      {
        field:"mobileNo",
        headerName:"Mobile Number",
      },
      {
        field:"selectedRoles",
        headerName: "Role",
        cellRenderer: (params: any) => {
          const rowIndex = params.rowIndex;

          return (
            <MultiSelectDropdown
              options={roles}
              label="User Roles"
              value={params.data.selectedRoles}
              // onChange={(newRoles:[]) => {
              //   setUserData((prev) =>
              //     prev.map((row, idx) =>
              //       idx === rowIndex ? { ...row, selectedRoles: newRoles } : row
              //     )
              //   );
              // }}
              onChange={()=>{}}
              name="Roles"
            />
          );
        },
        
        editable: false,
        filter: false,
      },
      

    ],[]);

  const defaultColDef = useMemo(
    () => ({
      editable: true,
      filter: true,
    }),
    []
  );

  useEffect(() => {
    const handleResize = () => {
      if (gridRef.current) {
        gridRef.current.api.sizeColumnsToFit();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [userData]);

  useEffect(() => {
    const updated = userData.map((row) => {
      const permissionBitwise = row.selectedRoles?.reduce(
        (acc: number, bitwise: number) => acc + bitwise, 0);
      return { ...row, permissionBitwise };
    });
    setUserData(updated);
  }, [userData.map((r) => r.selectedRoles).toString()]); 

  const handleAddRow = () => {
    const newRow = { userF: "", userL: "", email: "", status: "", mobileNo: "", selectedRoles: [], permissionBitwise: 0 };
    setUserData((prev) => [newRow, ...prev]);};

  return (
    <div className="h-screen p-10">
      <AgGridReact
        ref={gridRef}
        defaultColDef={defaultColDef}
        columnDefs={colDef}
        rowData={userData}
        autoSizeStrategy={{
          type: "fitGridWidth",
          defaultMinWidth: 100,
          columnLimits: [{ colId: "id", minWidth: 10 }],
        }}
        pagination={true}
        paginationPageSizeSelector={true}
        paginationAutoPageSize={true}
      />

      <button
        onClick={handleAddRow}
        className="px-4 py-2 rounded shadow bg-blue-600 text-white mt-4"
      >
        Add row
      </button>
    </div>
  );
}

const Dropdown = (props) => {
  return (
    props.value != null && (
      <div style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
        <span
          style={{
            borderLeft: "10px solid " + props.value,
            paddingRight: "5px",
          }}
        ></span>
        {props.value}
      </div>
    )
  );
};
