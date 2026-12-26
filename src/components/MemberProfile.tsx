import type { Member } from "../data/types";
import { Dialog } from "./Dialog";

export function MemberProfile({
  member,
  onClose,
}: {
  member: Member;
  onClose: () => void;
}) {
  return (
    <Dialog title="D_CODER / PERSONNEL DOSSIER" onClose={onClose}>
      <div className="dossier">
        {member.photo && (
          <img
            src={member.photo}
            alt={member.name}
            style={{
              objectPosition: member.photoPosition,
              objectFit: member.photoFit ?? "contain",
            }}
          />
        )}
        <p className="mono blue">{member.position}</p>
        <h2>{member.name}</h2>
        {member.branch && <p>{member.branch}</p>}
        {member.bio && (
          <>
            <h3>About the role</h3>
            <p>{member.bio}</p>
          </>
        )}
      </div>
    </Dialog>
  );
}
