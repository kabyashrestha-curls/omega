import React from "react";

const Hobbies = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-gray-800">Fred's Hobbies & Interests</h1>
        <p className="mt-4 text-gray-600">
          Aside from his passion for amateur radio, Fred enjoys a variety of hobbies that keep him engaged and active.
        </p>

        <div className="mt-6 space-y-4">
          <div className="p-4 bg-gray-200 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900">Entomology</h2>
            <p className="text-gray-700">
              Fred has a deep interest in insects. While he no longer collects them, he enjoys photographing them in their natural habitats.
            </p>
          </div>

          <div className="p-4 bg-gray-200 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900">Cooking</h2>
            <p className="text-gray-700">
              A passionate cook, Fred spends weekends experimenting with new recipes. He is also looking forward to harvesting truffles from his 200 truffle oak trees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hobbies;