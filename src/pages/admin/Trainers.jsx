import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2, Plus } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../services/api";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Modal from "../../components/admin/Modal";
import { getErrorMessage } from "../../utils/errors";

const emptyForm = { name: "", specialty: "" };

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchTrainers = async () => {
    try {
      const res = await api.get("/trainers");
      setTrainers(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't load trainers"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const openAddModal = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (trainer) => {
    setFormData({ name: trainer.name, specialty: trainer.specialty });
    setEditingId(trainer._id);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/trainers/${editingId}`, formData);
      } else {
        await api.post("/trainers", formData);
      }
      toast.success(editingId ? "Trainer updated" : "Trainer added");
      setIsModalOpen(false);
      fetchTrainers();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't save the trainer"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (trainer) => {
    if (!window.confirm(`Delete ${trainer.name}? They disappear from the website straight away.`)) return;
    try {
      await api.delete(`/trainers/${trainer._id}`);
      toast.success("Trainer deleted");
      fetchTrainers();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't delete the trainer"));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <motion.h1
          className="text-2xl font-bold text-brand-blue"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Trainers
        </motion.h1>
        <Button onClick={openAddModal}>
          <span className="flex items-center gap-2">
            <Plus size={16} /> Add Trainer
          </span>
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <Card key={trainer._id}>
              <h3 className="text-brand-blue font-bold text-lg">
                {trainer.name}
              </h3>
              <p className="text-brand-blue-light text-sm mt-1">
                {trainer.specialty}
              </p>
              <p className="text-brand-blue-light text-xs mt-1 mb-4">
                {trainer.is_recording
                  ? "Not shown to clients — time slots are now marked Recorded in Timetable, so you can delete this."
                  : trainer.display_name && trainer.display_name !== trainer.name
                    ? `Clients see: ${trainer.display_name}`
                    : ""}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => openEditModal(trainer)}
                  className="text-brand-blue-light hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  aria-label={`Edit ${trainer.name}`}
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(trainer)}
                  className="text-red-400 hover:text-red-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  aria-label={`Delete ${trainer.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Trainer" : "Add Trainer"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name, e.g. Miss Nukhba"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <input
            type="text"
            name="specialty"
            placeholder="Specialty (e.g. Yoga, HIIT)"
            value={formData.specialty}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <Button type="submit" className="w-full" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Save Changes" : "Add Trainer"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default Trainers;
