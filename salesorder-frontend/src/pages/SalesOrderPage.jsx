import React, { useEffect, useState } from "react";
import { getClients } from "../services/clients";
import { getItems } from "../services/items";
import { createOrder, getOrder } from "../services/salesOrders";
import { useNavigate, useParams } from "react-router-dom";

export default function SalesOrderPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [clients, setClients] = useState([]);
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({
    invoiceNo: "",
    clientId: 0,
    invoiceDate: new Date().toISOString().slice(0, 10),
    referenceNo: "",
    note: "",
    address1: "",
    address2: "",
    address3: "",
    suburb: "",
    state: "",
    postCode: "",
    lines: []
  });

  useEffect(() => {
    getClients().then(setClients);
    getItems().then(setItems);
    if (id && id !== "new") getOrder(id).then(setForm);
  }, []);

  function addRow() {
    setForm((f) => ({
      ...f,
      lines: [
        ...f.lines,
        {
          itemId: 0,
          note: "",
          quantity: 1,
          price: 0,
          taxRate: 0,
          exclAmount: 0,
          taxAmount: 0,
          inclAmount: 0
        }
      ]
    }));
  }

  function updateLine(idx, patch) {
    setForm((f) => {
      const lines = [...f.lines];
      lines[idx] = { ...lines[idx], ...patch };

      const excl = Number(lines[idx].quantity) * Number(lines[idx].price || 0);
      const tax = excl * (Number(lines[idx].taxRate || 0) / 100);

      lines[idx].exclAmount = excl;
      lines[idx].taxAmount = tax;
      lines[idx].inclAmount = excl + tax;

      return { ...f, lines };
    });
  }

  function save() {
    const totalExcl = form.lines.reduce(
      (s, l) => s + (Number(l.exclAmount) || 0),
      0
    );
    const totalTax = form.lines.reduce(
      (s, l) => s + (Number(l.taxAmount) || 0),
      0
    );
    const totalIncl = form.lines.reduce(
      (s, l) => s + (Number(l.inclAmount) || 0),
      0
    );

    const dto = { ...form, totalExcl, totalTax, totalIncl };
    createOrder(dto).then(() => nav("/"));
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Sales Order
      </h1>

      {/* SAVE BUTTON */}
      <div className="mb-4">
        <button
          onClick={save}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          Save Order
        </button>
      </div>

      {/* CUSTOMER + INVOICE DETAILS */}
      <div className="bg-white p-4 shadow rounded-lg grid grid-cols-2 gap-6">
        {/* LEFT SIDE */}
        <div>
          <label className="block font-medium mb-1">Customer Name</label>
          <select
            value={form.clientId}
            onChange={(e) =>
              setForm((f) => ({ ...f, clientId: Number(e.target.value) }))
            }
            className="border w-full p-2 rounded mb-3"
          >
            <option value={0}>Select</option>
            {clients.map((c) => (
              <option key={c.clientId} value={c.clientId}>
                {c.name}
              </option>
            ))}
          </select>

          {[
            ["Address 1", "address1"],
            ["Address 2", "address2"],
            ["Address 3", "address3"],
            ["Suburb", "suburb"],
            ["State", "state"],
            ["Post Code", "postCode"]
          ].map(([label, field]) => (
            <div key={field} className="mb-3">
              <label className="block text-sm mb-1">{label}</label>
              <input
                value={form[field] || ""}
                onChange={(e) =>
                  setForm((f) => ({ ...f, [field]: e.target.value }))
                }
                className="border w-full p-2 rounded"
              />
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Invoice No.", "invoiceNo"],
              ["Invoice Date", "invoiceDate"],
              ["Reference No.", "referenceNo"]
            ].map(([label, field]) => (
              <div key={field}>
                <label className="block text-sm mb-1">{label}</label>
                <input
                  type={field === "invoiceDate" ? "date" : "text"}
                  value={form[field]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [field]: e.target.value }))
                  }
                  className="border w-full p-2 rounded"
                />
              </div>
            ))}
          </div>

          {/* LARGE NOTE BOX */}
          <div className="mt-4">
            <label className="block text-sm mb-1">Note</label>
            <textarea
              value={form.note}
              onChange={(e) =>
                setForm((f) => ({ ...f, note: e.target.value }))
              }
              className="border w-full p-2 h-28 rounded"
            />
          </div>
        </div>
      </div>

      {/* LINE ITEMS */}
      <div className="bg-white shadow rounded-lg mt-6 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              {[
                "Item Code",
                "Description",
                "Note",
                "Quantity",
                "Price",
                "Tax%",
                "Excl Amount",
                "Tax Amount",
                "Incl Amount"
              ].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {form.lines.map((ln, i) => (
              <tr key={i} className="border-b">
                {/* ITEM SELECT */}
                <td className="px-2 py-1">
                  <select
                    value={ln.itemId}
                    onChange={(e) => {
                      const itemId = Number(e.target.value);
                      const item = items.find((x) => x.itemId === itemId);
                      updateLine(i, { itemId, price: item?.price || 0 });
                    }}
                    className="border p-1 rounded w-full"
                  >
                    <option value={0}>Select</option>
                    {items.map((it) => (
                      <option key={it.itemId} value={it.itemId}>
                        {it.itemCode}
                      </option>
                    ))}
                  </select>
                </td>

                {/* DESCRIPTION */}
                <td className="px-2 py-1">
                  {
                    items.find((x) => x.itemId === ln.itemId)?.description ||
                    ""
                  }
                </td>

                {/* NOTE */}
                <td className="px-2 py-1">
                  <input
                    value={ln.note}
                    onChange={(e) => updateLine(i, { note: e.target.value })}
                    className="border p-1 rounded w-full"
                  />
                </td>

                {/* QUANTITY, PRICE, TAX */}
                {["quantity", "price", "taxRate"].map((field) => (
                  <td key={field} className="px-2 py-1">
                    <input
                      type="number"
                      value={ln[field]}
                      onChange={(e) =>
                        updateLine(i, { [field]: e.target.value })
                      }
                      className="border p-1 rounded w-full"
                    />
                  </td>
                ))}

                {/* CALCULATED FIELDS */}
                <td className="px-2 py-1">{ln.exclAmount.toFixed(2)}</td>
                <td className="px-2 py-1">{ln.taxAmount.toFixed(2)}</td>
                <td className="px-2 py-1">{ln.inclAmount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD ROW BUTTON */}
      <button
        onClick={addRow}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700"
      >
        Add Row
      </button>

      {/* TOTALS SECTION */}
      <div className="bg-white p-4 shadow rounded-lg mt-6 w-64 ml-auto">
        {[
          ["Total Excl", form.lines.reduce((s, l) => s + l.exclAmount, 0)],
          ["Total Tax", form.lines.reduce((s, l) => s + l.taxAmount, 0)],
          ["Total Incl", form.lines.reduce((s, l) => s + l.inclAmount, 0)]
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between py-1">
            <span>{label}</span>
            <input
              readOnly
              value={value.toFixed(2)}
              className="border p-1 w-24 text-right rounded bg-gray-50"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
