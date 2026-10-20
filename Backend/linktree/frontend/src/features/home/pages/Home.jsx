import { useNavigate, useParams } from "react-router";
import { useHome } from "../hooks/useHome";
import { useEffect, useState } from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import CreateLinkModal from "./CreateLinkModal";

const Home = () => {
  let { username } = useParams();
  let { createLink, fetchLinks, handleLinkClick } = useHome();
  let { userLogout } = useAuth();
  let [links, setLinks] = useState([]);
  let [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  let navigate = useNavigate();

  let handleCreateLink = async (data) => {
    let response = await createLink(data);
    console.log("response -->", response);

    if (!response?.link) {
      throw new Error("Failed to create link");
    }
    setLinks((prevLinks) => [response.link, ...prevLinks]);
    return response;
  };

  useEffect(() => {
    let getLinksData = async () => {
      let fetchedData = await fetchLinks({ username });

      if (fetchedData?.links) {
        setLinks(fetchedData.links);
      } else {
        console.log("No links found");
      }
    };

    getLinksData();
  }, [username]);

  let handleLogout = async () => {
    await userLogout();
    alert("User logged out");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-12">
      <div className="mx-auto max-w-lg">
        <div className="relative mb-10 flex items-center justify-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-100">
            Links for <span className="text-indigo-400">@{username}</span>
          </h1>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="fixed right-30 top-10 rounded-lg border border-blue-500/30
                    bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-400
                      transition-colors hover:bg-blue-500/20 hover:text-blue-300"
          >
            Create New Link
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="fixed right-6 top-10 rounded-lg border border-red-500/30
                    bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400
                      transition-colors hover:bg-red-500/20 hover:text-red-300"
          >
            Logout
          </button>
        </div>

        <div className="space-y-4">
          {links && links.length > 0 ? (
            links.map((link) => (
              <button
                key={link._id}
                type="button"
                onClick={() => {
                  handleLinkClick({ linkId: link._id });
                  window.open(link.url, "_blank", "noopener,noreferrer");
                }}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-gray-800 bg-gray-900 px-5 py-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/60 hover:bg-gray-900/80 hover:shadow-lg hover:shadow-indigo-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-gray-100 transition-colors group-hover:text-indigo-400">
                    {link.title}
                  </h2>

                  <p className="mt-2 break-all text-sm leading-relaxed text-gray-400">
                    {link.url}
                  </p>
                </div>

                <span className="shrink-0 rounded-lg bg-gray-800 p-2 text-gray-400 transition-colors group-hover:bg-indigo-500/10 group-hover:text-indigo-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </button>
            ))
          ) : (
            <p className="rounded-2xl border border-gray-800 bg-gray-900 px-6 py-10 text-center text-gray-400">
              No links found for this user.
            </p>
          )}
          {isCreateModalOpen && (
            <CreateLinkModal
              onClose={() => setIsCreateModalOpen(false)}
              onCreate={handleCreateLink}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
