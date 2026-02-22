import { Text, View } from '@react-pdf/renderer';
import { globalStyles as s } from '../GuideStyles';

interface BulletItemProps {
  title?: string;
  points: string[];
}

const BulletItem = ({ title, points = [] }: BulletItemProps) => {
  return (
    <View>
      {title ? <Text style={s.listTitle}>{title}</Text> : null}
      {points.map((point, index) => {
        return (
          <View key={index} style={s.listItem}>
            <Text style={s.bullet}>•</Text>
            <View style={s.listItemContent}>
              <Text>{point}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default BulletItem;
