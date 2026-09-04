import { format } from "date-fns";
import React from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const ManageTable = ({ post, fetchPosts }) => {
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Volunteer Post?",
      text: "This action cannot be undone. Are you sure you want to remove this post?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${import.meta.env.VITE_API_URL}/manage/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Your volunteer post has been removed.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
              });
              fetchPosts();
            }
          })
          .catch((err) => {
            console.error("Delete failed:", err);
            Swal.fire("Error", "Could not delete this post.", "error");
          });
      }
    });
  };

  return (
    <tr className="hover:bg-base-200/50 transition-colors">
      <td className="font-semibold text-base-content max-w-[220px] truncate">
        {post.title}
      </td>

      <td className="text-base-content/70 text-xs">
        {post.organizerEmail}
      </td>

      <td className="text-base-content/70 text-xs whitespace-nowrap">
        {post.deadline ? format(new Date(post.deadline), "PP") : "Ongoing"}
      </td>

      <td>
        <span className="badge badge-sm badge-outline font-semibold">
          {post.needVolunteer} spots
        </span>
      </td>

      <td>
        <span className="badge badge-primary badge-sm font-medium">
          {post.category || "General"}
        </span>
      </td>

      <td>
        <button
          onClick={() => handleDelete(post._id)}
          title="Delete Post"
          className="p-2 rounded-lg text-error hover:bg-error/10 transition-colors"
        >
          <FiTrash2 size={18} />
        </button>
      </td>

      <td>
        <Link to={`/update/${post._id}`}>
          <button
            title="Edit Post"
            className="p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors"
          >
            <FiEdit2 size={18} />
          </button>
        </Link>
      </td>
    </tr>
  );
};

export default ManageTable;
