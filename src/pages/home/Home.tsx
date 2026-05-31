import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Card, Button } from "../../components/common";
import { logout } from "../../redux/slices/authSlice";
import { resetOnboarding } from "../../redux/slices/onboardingSlice";
import { motion } from "framer-motion";
import { FaUser, FaMusic, FaCheckCircle, FaSignOutAlt } from "react-icons/fa";

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: any) => state.auth);
  const { personalProfile, favoriteSongs } = useSelector(
    (state: any) => state.onboarding,
  );

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetOnboarding());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 py-12">
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome, {personalProfile?.name || user?.username}! 👋
            </h1>
            <p className="text-slate-300">
              Your onboarding journey is complete
            </p>
          </div>
          <Button
            onClick={handleLogout}
            variant="danger"
            className="flex items-center gap-2"
          >
            <FaSignOutAlt size={16} />
            Logout
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-slate-50 shadow-xl transition-all duration-300 hover:shadow-2xl hover:from-indigo-50 hover:to-purple-50">
            {/* Background gradient effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-300"></div>

            <div className="relative p-8">
              {/* Profile Section */}
              <div className="mb-8 text-center border-b border-slate-200 pb-8">
                {personalProfile?.profilePicture && (
                  <img
                    src={personalProfile.profilePicture}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-6 border-4 border-indigo-200 shadow-lg"
                  />
                )}
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Profile Information
                </h2>

                <div className="space-y-3 text-slate-700">
                  <div className="text-left flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <span className="font-semibold text-slate-900 min-w-20">
                      Name:
                    </span>
                    <span>{personalProfile?.name}</span>
                  </div>
                  <div className="text-left flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <span className="font-semibold text-slate-900 min-w-20">
                      Age:
                    </span>
                    <span>{personalProfile?.age}</span>
                  </div>
                  <div className="text-left flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <span className="font-semibold text-slate-900 min-w-20">
                      Email:
                    </span>
                    <span className="break-all">{personalProfile?.email}</span>
                  </div>
                </div>
              </div>

              {/* Favorite Songs Section */}
              <div className="mb-8 border-b border-slate-200 pb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl text-purple-600">
                    <FaMusic />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Favorite Songs
                  </h3>
                </div>
                <div className="space-y-2 ml-12">
                  {favoriteSongs.length > 0 ? (
                    favoriteSongs.map((song: any, index: any) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all duration-200"
                      >
                        <p className="font-semibold text-slate-900">
                          {song.title}
                        </p>
                        <p className="text-sm text-slate-600">
                          by {song.artist}
                        </p>
                      </motion.div>
                    ))
                  ) : (
                    <p className="text-slate-500 italic">
                      No favorite songs added yet
                    </p>
                  )}
                </div>
              </div>

              {/* Status Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl text-green-600">
                    <FaCheckCircle />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Status</h3>
                </div>
                <div className="ml-12 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="font-semibold text-green-900">
                      Onboarding Complete
                    </span>
                  </div>
                  <p className="text-sm text-green-800">
                    All steps completed successfully! Your profile is ready to
                    use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
