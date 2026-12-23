// Purpose: Renders the React Services page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useEffect, useState } from "react";
import Dashboard from "./dashboard";
import ServiceCard from "../../components/ServiceCard";
import service from "../../apiManger/service";
import { Button, Input, Modal, Form, Spin, Switch } from "antd";
import toast from "react-hot-toast";
import { FiPlus } from "react-icons/fi";

const Services = () => {
  const [services, setServices] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const response = await service.getAllServices();
        setServices(response?.data?.services || []);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleCreateService = async (values) => {
    setLoading(true);
    try {
      const response = await service.createService(values);
      setServices((prevServices) => [...prevServices, response?.data?.service]);
      setIsModalVisible(false);
      toast.success("Service created successfully!");
    } catch (error) {
      console.error("Error creating service:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditService = async (values) => {
    setLoading(true);
    try {
      const response = await service.editService(editingService._id, values);
      setServices((prevServices) =>
        prevServices.map((servic) =>
          servic._id === editingService._id ? response.data.service : servic
        )
      );
      setIsModalVisible(false);
      setEditingService(null);
      toast.success("Service updated successfully!");
    } catch (error) {
      console.error("Error editing service:", error);
      toast.error("Failed to update service. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (item) => {
    if (!item?._id) return;
    setLoading(true);
    try {
      const nextActive = !item.active;
      const response = await service.editService(item._id, {
        active: nextActive,
      });
      const updated = response?.data?.service || { ...item, active: nextActive };
      setServices((prev) =>
        prev.map((s) => (s._id === item._id ? updated : s))
      );
      toast.success(
        updated.active ? "Service enabled" : "Service disabled"
      );
    } catch (error) {
      console.error("Error toggling service status:", error);
      toast.error("Failed to update service status.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingService(item);
    setIsModalVisible(true);
  };

  return (
    <Dashboard>
      <div className="p-4 sm:p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Services</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Publish active 1:1 sessions for students to book.
            </p>
          </div>

          <Button
            className="!w-full !rounded-lg !bg-[#1D4ED8] hover:!bg-[#1E40AF] sm:!w-auto"
            type="primary"
            onClick={() => {
              setEditingService(null);
              setIsModalVisible(true);
            }}
          >
            <FiPlus className="inline-block mr-1.5" /> Add New
          </Button>
        </div>

        <Modal
          title={editingService ? "Edit Service" : "Create New Service"}
          open={isModalVisible}
          onCancel={() => {
            setIsModalVisible(false);
            setEditingService(null);
          }}
          footer={null}
          destroyOnClose
        >
          <Form
            onFinish={editingService ? handleEditService : handleCreateService}
            initialValues={editingService || { active: false }}
            layout="vertical"
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[
                { required: true, message: "Please enter the service name!" },
              ]}
            >
              <Input placeholder="e.g., System Design Mock Interview" />
            </Form.Item>
            <Form.Item
              label="Description"
              name="description"
              rules={[
                {
                  required: true,
                  message: "Please enter the service description!",
                },
              ]}
            >
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item
              label="Duration (minutes)"
              name="duration"
              rules={[
                {
                  required: true,
                  message: "Please enter the service duration!",
                },
              ]}
            >
              <Input type="number" min={1} />
            </Form.Item>
            <Form.Item
              label="Price (INR)"
              name="price"
              rules={[
                { required: true, message: "Please enter the service price!" },
              ]}
            >
              <Input type="number" min={0} />
            </Form.Item>

            <Form.Item label="Active" name="active" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full !bg-[#1D4ED8] hover:!bg-[#1E40AF]"
            >
              {editingService ? "Save Changes" : "Create Service"}
            </Button>
          </Form>
        </Modal>

        <Spin spinning={loading}>
          <div className="grid grid-cols-1 gap-6 mt-4 md:grid-cols-2 lg:grid-cols-3">
            {services?.map((servic) => (
              <ServiceCard
                key={servic._id}
                service={servic}
                onEdit={() => handleEdit(servic)}
                onToggleActive={() => handleToggleActive(servic)}
              />
            ))}
          </div>
        </Spin>
      </div>
    </Dashboard>
  );
};

export default Services;