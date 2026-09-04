import { format } from "date-fns";
import React from "react";
import { FiXCircle } from "react-icons/fi";
import Swal from "sweetalert2";

const RequestTabel = ({ req, fetchRequest }) => {
  const handleCancel = (id) => {
    Swal.fire({
      title: "Cancel Application?",
      text: "Are you sure you want to withdraw your volunteer request?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, cancel request",
      cancelButtonText: "Keep it",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${import.meta.env.VITE_API_URL}/request/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Withdrawn!",
                text: "Your volunteer request has been cancelled.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
              });
              fetchRequest();
            }
          })
          .catch((err) => {
            console.error("Cancel failed:", err);
            Swal.fire("Error", "Could not cancel request.", "error");
          });
      }
    });
  };

  return (
    <tr className="hover:bg-base-200/50 transition-colors">
      <td className="font-semibold text-base-content max-w-[220px] truncate">
        {req.title}
      </td>

      <td className="text-base-content/70 text-xs">
        {req.organizerEmail}
      </td>

      <td className="text-base-content/70 text-xs whitespace-nowrap">
        {req.deadline ? format(new Date(req.deadline), "PP") : "Ongoing"}
      </td>

      <td>
        <span className="badge badge-sm badge-outline font-semibold">
          {req.needVolunteer || 0} spots
        </span>
      </td>

      <td>
        <span className="badge badge-secondary badge-sm font-medium">
          {req.category || "General"}
        </span>
      </td>

      <td>
        <button
          onClick={() => handleCancel(req._id)}
          title="Withdraw Request"
          className="p-2 rounded-lg text-error hover:bg-error/10 transition-colors flex items-center gap-1 text-xs font-semibold"
        >
          <FiXCircle size={18} />
          <span className="hidden sm:inline">Cancel</span>
        </button>
      </td>
    </tr>
  );
};

export default RequestTabel;
