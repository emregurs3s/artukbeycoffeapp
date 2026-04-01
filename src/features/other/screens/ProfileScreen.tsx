import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

export default function ProfileScreen() {
  const [name, setName] = useState('Emre Gündüz');
  const [email, setEmail] = useState('emre@example.com');
  const [phone, setPhone] = useState('+90 555 123 45 67');
  const [birthday, setBirthday] = useState('1995-08-15');
  const [editing, setEditing] = useState(false);

  const handleSave = () => {
    setEditing(false);
    Alert.alert('Saved', 'Profile updated successfully!');
  };

  const Field = ({
    label, value, onChangeText, editable = true,
  }: { label: string; value: string; onChangeText: (v: string) => void; editable?: boolean }) => (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.fieldInput, !editing && styles.fieldInputReadonly]}
        value={value}
        onChangeText={onChangeText}
        editable={editing && editable}
        placeholderTextColor={Colors.textMuted}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('Photo', 'Change profile photo')}>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Field label="Full Name" value={name} onChangeText={setName} />
          <Field label="Email" value={email} onChangeText={setEmail} />
          <Field label="Phone" value={phone} onChangeText={setPhone} />
          <Field label="Birthday" value={birthday} onChangeText={setBirthday} />
        </View>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => Alert.alert('Password', 'Change password flow coming soon')}
          >
            <Ionicons name="lock-closed-outline" size={18} color={Colors.textSecondary} style={styles.menuIcon} />
            <Text style={styles.menuText}>Change Password</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => Alert.alert('Notifications', 'Notification preferences coming soon')}
          >
            <Ionicons name="notifications-outline" size={18} color={Colors.textSecondary} style={styles.menuIcon} />
            <Text style={styles.menuText}>Notification Preferences</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {editing ? (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditing(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },

  avatarSection: { alignItems: 'center', marginBottom: Spacing.xl },
  avatar: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: { fontSize: 40, fontWeight: FontWeight.bold, color: Colors.surface },
  changePhotoText: { fontSize: FontSize.sm, color: Colors.primary, fontWeight: FontWeight.semiBold },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  field: { marginBottom: Spacing.md },
  fieldLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semiBold, color: Colors.textSecondary, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldInput: {
    fontSize: FontSize.md,
    color: Colors.text,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.primary,
    paddingVertical: Spacing.xs,
  },
  fieldInputReadonly: { borderBottomColor: Colors.border },

  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.sm },
  menuIcon: { marginRight: Spacing.md, width: 24 },
  menuText: { flex: 1, fontSize: FontSize.md, color: Colors.text },
  menuArrow: { fontSize: FontSize.xl, color: Colors.textMuted },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.xs },

  actionRow: { flexDirection: 'row', gap: Spacing.md },
  cancelBtn: {
    flex: 1, borderRadius: Radius.full,
    paddingVertical: Spacing.md, alignItems: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
  },
  cancelBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.textSecondary },
  saveBtn: {
    flex: 2, backgroundColor: Colors.primary,
    borderRadius: Radius.full, paddingVertical: Spacing.md, alignItems: 'center',
  },
  saveBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
  editBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.full,
    paddingVertical: Spacing.md, alignItems: 'center',
  },
  editBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
});
