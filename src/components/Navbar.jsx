"use client";
import React from "react";
import userAvatar from "@/assets/user.png";
import Link from "next/link";
import Image from "next/image";
import Navlink from "./Navlink";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { data: session ,isPending} = authClient.useSession();
  const user = session?.user;

  return (
    <div className=" justify-between flex container mx-auto mt-6">
      <div></div>
      <ul className="flex justify-between items-center gap-6">
        <Navlink href={"/"}>
          <li>Home</li>
        </Navlink>
        <Navlink href={"/about"}>
          <li>About</li>
        </Navlink>
        <Navlink href={"/career"}>
          <li>Career</li>
        </Navlink>
      </ul>

      {isPending ? "Loading..." : user ? (
        <div className="flex items-center gap-2">
          <h2>Welcome {user?.name}</h2>
          <Image
            src={user?.image || userAvatar}
            alt="user avatar"
            width={60}
            height={60}
            className=" rounded-full border border-gray-300 p-2"
          />
          <button onClick={async ()=> await authClient.signOut()} className="btn btn-primary text-white">Logout</button>
        </div>
      ) : (
        <button className="btn btn-primary text-white">
          <Link href={"/login"}>Login</Link>
        </button>
      )}
    </div>
  );
};

export default Navbar;
