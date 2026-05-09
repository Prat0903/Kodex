import React from "react";
import Navbar from "../../features/dashboard/ui/components/Navbar";
import { Outlet } from "react-router";
import { Group, Panel } from "react-resizable-panels";
import Player from "../../features/player/ui/components/Player";

const DashboardLayout = () => {
  return (
    <div className="h-screen bg-black text-white">
      <Navbar />
      <div className="h-[80%]">
        <Group>
          <Panel maxSize={"18%"} minSize={"12%"} className="bg-[#121212] p-5">
            Left
          </Panel>
          <Panel className="p-5">
            <Outlet />
          </Panel>
          <Panel maxSize={"18%"} minSize={"15%"} className="bg-[#121212] p-5">
            Right
          </Panel>
        </Group>
      </div>
      <div>
        <Player />
      </div>
    </div>
  );
};

export default DashboardLayout;
