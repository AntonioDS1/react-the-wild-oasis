import supabase, { supabaseUrl } from "./supabase";

export const signup = async ({ fullName, email, password }) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });
  if (error) throw new Error(error.message);

  return data;
};

export const login = async ({ email, password }) => {
  // Da Integrations => Data API => Docs => Menu => User Management

  let { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  return data;
};
export const getCurrentUser = async () => {
  let { data: session } = await supabase.auth.getSession();

  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);

  return data.user;
};
export const logout = async () => {
  let { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
};
export const updateCurrentUser = async ({ password, fullName, avatar }) => {
  // Update fullName

  let updateData;

  if (password)
    updateData = { password }; // or only the password
  else if (fullName) updateData = { data: { fullName } };

  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) throw new Error(error.message);

  if (!avatar) return data;

  // Upload the avatar on Supabase (sending file to the bucket)

  const fileName = `avatar-${data.user.id}-${Math.random()}`;

  const { error: errorUploadAvatar } = await supabase.storage
    .from("Avatars")
    .upload(fileName, avatar);

  if (errorUploadAvatar) throw new Error(errorUploadAvatar.message);

  // Update avatar in user (sending the link of the file in the bucket to the current user)

  const { data: updatedUser, error: updateError } = supabase.auth.updateUser({
    data: {
      avatar: `${supabaseUrl}/storage/v1/object/public/Avatars/${fileName}`,
    },
  });

  if (updateError) throw new Error(updateError.message);

  return updatedUser;
};
