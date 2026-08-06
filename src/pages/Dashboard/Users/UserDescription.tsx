import Header from "../../../components/Layouts/common/Header";
import PopUp_layout from "../../../components/Layouts/common/PopUp_layout";
import type { User } from "../../../types/types";

export default function UserDescription({ user, close }: { user: User, close: () => void }) {
  return (
    <PopUp_layout>
      <>
        <Header title="User Details" close={close} />
        <div className="flex gap-4 py-4 h-full w-full">
          <Info user={user} />
        </div>
        <div className="flex w-full border-t border-border pt-2">
          <button className="btn-outline ml-auto">Modify</button>
        </div>
      </>
    </PopUp_layout>
  );
}

const Info = ({ user }: { user: User }) => {
  return (
    <div className="flex flex-col gap-4 items-center w-90 bg-muted/20 rounded-md p-1 h-full">
      <div className="py-2 flex flex-col items-center justify-center text-muted">
        <span className="size-40 rounded-full border border-border">
          <img
            src={user.image ? user.image : "/default_image.png"}
            alt="Image"
            className="object-cover w-full h-full rounded-full"
          />
        </span>
        <h2 className="font-semibold py-2 text-xl text-heading">
          {user.firstName} {user.lastName}
        </h2>
        <p>{user.email}</p>
        <p>{user.address?.country}</p>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-col">
          <h2 className="font-semibold">Phone</h2>
          <p className="text-muted">{user.phone}</p>
        </div>
        <div className="flex flex-col">
          <h2 className="font-semibold">Society</h2>
          <p className="text-muted">{user.company?.name}</p>
        </div>
      </div>
    </div>
  );
};
