// Purpose: Renders the React Profile page.
// Flow: Loads state or API data, handles interactions, renders JSX, and exports the page.

import React, { useRef, useState } from "react";
import { Button, Avatar, Input, Modal, Form, Spin, message } from "antd";
import { useNavigate } from "react-router-dom";
import {
  AiOutlineUser,
  AiOutlineMail,
  AiFillLinkedin,
  AiFillGithub,
  AiFillTwitterCircle,
  AiFillFacebook,
  AiFillInstagram,
} from "react-icons/ai";
import Dashboard from "./dashboard";
import useUserStore from "../../store/user";
import userAPI from "../../apiManger/user";

const Profile = () => {
  const { setUser, user: mentorData } = useUserStore();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const social = mentorData?.profile?.social || mentorData?.social || {};

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await userAPI.uploadImage(formData);
      setUser({ ...mentorData, photoUrl: response.data.photoUrl });
      message.success("Profile photo updated.");
    } catch (error) {
      console.error("Image upload failed", error);
      message.error("Failed to upload photo.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values) => {
    const updatedUserData = {
      tags: (values.skills || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      title: values.title,
      bio: values.bio,
      college: values.college,
      social: {
        linkedin: values.social?.linkedin || "",
        github: values.social?.github || "",
        twitter: values.social?.twitter || "",
        facebook: values.social?.facebook || "",
        instagram: values.social?.instagram || "",
      },
    };

    try {
      setLoading(true);
      const response = await userAPI.updateUser(updatedUserData);
      const nextUser = response?.data?.user || {
        ...mentorData,
        profile: { ...mentorData?.profile, ...updatedUserData },
      };
      setUser(nextUser);
      message.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update failed", error);
      message.error("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { key: "linkedin", href: social.linkedin, icon: AiFillLinkedin, cls: "text-[#0A66C2]" },
    { key: "github", href: social.github, icon: AiFillGithub, cls: "text-slate-800" },
    { key: "twitter", href: social.twitter, icon: AiFillTwitterCircle, cls: "text-sky-500" },
    { key: "facebook", href: social.facebook, icon: AiFillFacebook, cls: "text-[#1D4ED8]" },
    { key: "instagram", href: social.instagram, icon: AiFillInstagram, cls: "text-pink-600" },
  ];

  return (
    <Dashboard>
      <div className="flex flex-col items-center w-full py-4 px-2 sm:px-6">
        <div className="w-full max-w-4xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                My Profile
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Click your avatar to upload a new photo.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Button
                type="primary"
                className="!bg-[#1D4ED8] hover:!bg-[#1E40AF] rounded-lg"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
              {mentorData?.role === "admin" && (
                <Button
                  className="rounded-lg"
                  onClick={() => navigate("/dashboard/admin")}
                >
                  Admin Dashboard
                </Button>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-8 space-y-7 bg-white border border-slate-200/90 shadow-sm rounded-2xl">
            <Spin spinning={loading}>
              <div className="flex justify-center">
                <Avatar
                  onClick={() => {
                    if (!loading) inputRef.current?.click();
                  }}
                  size={152}
                  src={
                    mentorData?.photoUrl ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      mentorData?.name || "User"
                    )}&background=1D4ED8&color=fff&bold=true`
                  }
                  className="border-4 border-blue-50 shadow-sm cursor-pointer"
                />
              </div>
            </Spin>

            <div className="text-center space-y-2">
              <h3 className="text-3xl font-bold text-slate-900">
                {mentorData?.name}
              </h3>
              <p className="flex items-center justify-center gap-2 text-sm text-slate-600">
                <AiOutlineMail />
                {mentorData?.email}
              </p>
              {mentorData?.profile?.title && (
                <p className="flex items-center justify-center gap-2 text-sm font-medium text-[#1D4ED8]">
                  <AiOutlineUser />
                  {mentorData.profile.title}
                </p>
              )}
              {mentorData?.profile?.college && (
                <p className="text-sm text-slate-600">
                  {mentorData.profile.college}
                </p>
              )}
              {mentorData?.profile?.bio && (
                <p className="max-w-xl mx-auto pt-2 text-sm text-slate-600 leading-relaxed">
                  {mentorData.profile.bio}
                </p>
              )}
              {mentorData?.profile?.tags?.length > 0 && (
                <div className="flex flex-wrap justify-center gap-1.5 pt-3">
                  {mentorData.profile.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-medium bg-blue-50 text-[#1D4ED8] rounded-full border border-blue-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              disabled={loading}
            />

            <div className="pt-5 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-center text-slate-400 mb-3">
                Connect with Me
              </h3>
              <div className="flex justify-center gap-4">
                {socialLinks.map(({ key, href, icon: Icon, cls }) => (
                  <a
                    key={key}
                    href={href || "#"}
                    target={href ? "_blank" : undefined}
                    rel={href ? "noopener noreferrer" : undefined}
                    aria-label={key}
                    className={`p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors ${cls} ${
                      !href ? "opacity-35 pointer-events-none" : ""
                    }`}
                  >
                    <Icon className="text-2xl" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <Modal
            title="Edit Profile"
            open={isEditing}
            width="min(520px, calc(100vw - 32px))"
            onCancel={() => setIsEditing(false)}
            footer={null}
            destroyOnClose
          >
            <Form
              initialValues={{
                title: mentorData?.profile?.title || "",
                skills: (mentorData?.profile?.tags || []).join(", "),
                bio: mentorData?.profile?.bio || "",
                college: mentorData?.profile?.college || "",
                social: {
                  linkedin: social.linkedin || "",
                  github: social.github || "",
                  twitter: social.twitter || "",
                  facebook: social.facebook || "",
                  instagram: social.instagram || "",
                },
              }}
              onFinish={handleSubmit}
              layout="vertical"
            >
              <Form.Item label="Title" name="title">
                <Input placeholder="e.g., Senior Backend Engineer" />
              </Form.Item>
              <Form.Item label="Skills" name="skills">
                <Input placeholder="Comma separated (e.g., React, Node.js, DSA)" />
              </Form.Item>
              <Form.Item label="Bio" name="bio">
                <Input.TextArea rows={3} />
              </Form.Item>
              <Form.Item label="College / Organization" name="college">
                <Input />
              </Form.Item>
              <Form.Item label="LinkedIn" name={["social", "linkedin"]}>
                <Input />
              </Form.Item>
              <Form.Item label="GitHub" name={["social", "github"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Twitter / X" name={["social", "twitter"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Facebook" name={["social", "facebook"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Instagram" name={["social", "instagram"]}>
                <Input />
              </Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                className="w-full !bg-[#1D4ED8] hover:!bg-[#1E40AF]"
              >
                Save Changes
              </Button>
            </Form>
          </Modal>
        </div>
      </div>
    </Dashboard>
  );
};

export default Profile;