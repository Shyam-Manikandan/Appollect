import { useState, useRef, useMemo, useCallback, useEffect } from "react";
import songs from "../Data/Songstore";

import { AgGridReact } from "ag-grid-react";
import {
  ModuleRegistry,
  AllCommunityModule,
  colorSchemeLightWarm,
  themeQuartz,
} from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

import "../Styles/Table.css";

export default function Table() {
  const [rowData, setRowData] = useState(songs);
  const [searchText, setSearchText] = useState("");
  const gridRef = useRef<AgGridReact>(null);

  const myTheme = themeQuartz.withPart(colorSchemeLightWarm).withParams({
    backgroundColor: "#26252b",
    foregroundColor: "#ffffff",
    headerBackgroundColor: "#2d2d2d",
    rowHoverColor: "rgba(47, 50, 58, 1)",
  });

  const handleAddRow = () => {
    const newRow = { id: 0, l1: "", l2: "" };
    setRowData((prev) => [newRow, ...prev]);
     setTimeout(() => {
      if (gridRef.current) {
        gridRef.current.api.sizeColumnsToFit();
      }
    });
  };

  const handleRemoveSelected = () => {
    const selected = gridRef.current?.api.getSelectedRows() || [];
    const count = selected.length;

    if (count === 0) {
      alert("No rows selected.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${count} row${count > 1 ? "s" : ""}?`
    );

    if (!confirmDelete) {
      return;
    }
    setRowData((prev) => prev.filter((row) => !selected.includes(row)));
  };

  const handlePrintData = () => {
    if (gridRef.current) {
    gridRef.current.api.stopEditing();
  }
    console.log("Current Table Data as Array:", rowData);
  };

  const deleteRow = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (rowToDelete: any) => {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this row?"
      );

      if (!confirmDelete) {
        return;
      }
      const updatedData = rowData.filter((row) => row !== rowToDelete);
      setRowData(updatedData);
    },[rowData]);


useEffect(() => {
    const handleResize = () => {
      if (gridRef.current) {
        gridRef.current.api.sizeColumnsToFit();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [rowData]);

  const defaultColDef = useMemo(
    () => ({
      editable: true,
      filter: true,
    }),[]);

  const columnDefs = useMemo(() => [
      {
        headerName: "Name",
        field: "id",
      },
      {
        headerName: "Department",
        field: "l1",
      },
      {
        headerName: "Contact Number",
        field: "l2",
      },
      {
        headerName: "Actions",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        cellRenderer: (params: any) => (
          <button className="del-btn" onClick={() => deleteRow(params.data)}>
            Delete
          </button>
        ),
        editable: false,
        filter: false,
      },
    ],[deleteRow]);

    const customfilterpresent = useMemo(() => () => {
      return searchText.trim().length > 0
    },[searchText])

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const customfilterpass= useMemo(()=> (node : any) => {
      if(!searchText) return true;
      const textlower= searchText.toLowerCase();

      return(
        node.data.Name.toLowerCase().includes(textlower) ||
        String(node.data.contactNumber).includes(searchText)
      );

    },[searchText])

  return (
    <div>
      <div className="btn-row">
        <div>
          <input
            type="search"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            className="search"
          />
        </div>
        <div>
          <button onClick={handleAddRow} className="Add-btn">
            Add Row
          </button>
          <button onClick={handleRemoveSelected} className="remove-btn">
            Remove Selected
          </button>
          <button onClick={handlePrintData} className="print-btn">
            Print Data(console)
          </button>
        </div>
      </div>
      <div className="table">
        <AgGridReact
          theme={myTheme}
          ref={gridRef}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowData={rowData}
           rowSelection={{ mode: "multiRow" }}
          autoSizeStrategy={{
            type: "fitGridWidth",
            defaultMinWidth: 100,
            columnLimits: [{ colId: "id", minWidth: 10 }],
          }}
          // quickFilterText={searchText}
          isExternalFilterPresent={customfilterpresent}
          doesExternalFilterPass={customfilterpass}
          pagination={true}
          paginationAutoPageSize={true}
          paginationPageSizeSelector={true}
        />
      </div>
    </div>
  );
}
